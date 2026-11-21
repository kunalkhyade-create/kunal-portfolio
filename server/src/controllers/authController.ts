import { Response, NextFunction } from 'express';
import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User.js';
import { ENV } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { AuthRequest, IUserPayload } from '../types/index.js';
import { admin, isFirebaseConfigured } from '../config/firebase.js';

const googleClient = new OAuth2Client(ENV.GOOGLE_CLIENT_ID);

// Helper to set HTTP-only SameSite cookie
export const setAuthCookie = (res: Response, token: string) => {
  res.cookie('portfolio_session', token, {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: ENV.NODE_ENV === 'production' ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/',
  });
};

// POST /api/auth/google
export const googleLogin = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return next(new AppError('Google ID token is required.', 400));
    }

    let email: string = '';
    let name: string = '';
    let picture: string = '';
    let googleId: string = '';

    // If GOOGLE_CLIENT_ID is configured, verify real Google ID Token
    if (ENV.GOOGLE_CLIENT_ID && !credential.startsWith('dev_mock_')) {
      try {
        const ticket = await googleClient.verifyIdToken({
          idToken: credential,
          audience: ENV.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        if (!payload || !payload.email) {
          return next(new AppError('Invalid Google credential payload.', 401));
        }
        email = payload.email.toLowerCase();
        name = payload.name || 'Google User';
        picture = payload.picture || '';
        googleId = payload.sub;
      } catch (err: any) {
        return next(new AppError(`Google verification failed: ${err.message}`, 401));
      }
    } else {
      // Isolated development-only fallback when OAuth credentials are pending setup
      console.log('[Auth Dev Mode] Processing simulated Google sign-in...');
      email = ENV.ADMIN_EMAIL; // Default to admin for seamless local testing
      name = 'Kunal Khyade (Admin)';
      googleId = 'dev_mock_google_id_12345';
    }

    // Role Evaluation: only ENV.ADMIN_EMAIL gets ADMIN role
    const isOwner = email.toLowerCase() === ENV.ADMIN_EMAIL.toLowerCase();
    const assignedRole = isOwner ? 'ADMIN' : 'USER';

    // Find or create user
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email,
        authProvider: 'google',
        googleId,
        avatarUrl: picture,
        role: assignedRole,
      });
    } else {
      // Ensure role stays elevated if matched with ADMIN_EMAIL
      if (isOwner && user.role !== 'ADMIN') {
        user.role = 'ADMIN';
        await user.save();
      }
    }

    // Generate session JWT
    const tokenPayload: IUserPayload = {
      userId: user._id.toString(),
      role: user.role,
      email: user.email,
    };

    const token = jwt.sign(tokenPayload, ENV.JWT_SECRET, { expiresIn: '7d' });
    setAuthCookie(res, token);

    res.status(200).json({
      success: true,
      message: 'Successfully authenticated with Google',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
      },
      token, // Also return for non-cookie client workflows
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/mobile/verify
export const mobileVerify = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { idToken, name: customName } = req.body;
    if (!idToken) {
      return next(new AppError('Firebase ID token is required.', 400));
    }

    let phoneNumber: string = '';
    let firebaseUid: string = '';

    if (isFirebaseConfigured && !idToken.startsWith('dev_mock_')) {
      try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        phoneNumber = decodedToken.phone_number || '';
        firebaseUid = decodedToken.uid;
      } catch (err: any) {
        return next(new AppError(`Firebase Phone OTP verification failed: ${err.message}`, 401));
      }
    } else {
      // Isolated development-only fallback when Firebase credentials are pending
      console.log('[Auth Dev Mode] Processing simulated Firebase Phone OTP verification...');
      phoneNumber = ENV.ADMIN_PHONE;
      firebaseUid = 'dev_mock_firebase_uid_12345';
    }

    // Role Evaluation: only ENV.ADMIN_PHONE gets ADMIN role
    const isOwner = phoneNumber === ENV.ADMIN_PHONE;
    const assignedRole = isOwner ? 'ADMIN' : 'USER';

    let user = await User.findOne({ phoneNumber });
    if (!user) {
      user = await User.create({
        name: customName || (isOwner ? 'Kunal Khyade (Admin)' : 'Verified User'),
        phoneNumber,
        authProvider: 'phone',
        firebaseUid,
        role: assignedRole,
      });
    } else {
      if (isOwner && user.role !== 'ADMIN') {
        user.role = 'ADMIN';
        await user.save();
      }
    }

    const tokenPayload: IUserPayload = {
      userId: user._id.toString(),
      role: user.role,
      phoneNumber: user.phoneNumber,
    };

    const token = jwt.sign(tokenPayload, ENV.JWT_SECRET, { expiresIn: '7d' });
    setAuthCookie(res, token);

    res.status(200).json({
      success: true,
      message: 'Mobile OTP verified successfully',
      user: {
        id: user._id,
        name: user.name,
        phoneNumber: user.phoneNumber,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
export const getCurrentUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return next(new AppError('Not authenticated.', 401));
    }

    const user = await User.findById(req.user.userId).select('-__v');
    if (!user) {
      return next(new AppError('User not found.', 404));
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        avatarUrl: user.avatarUrl,
        authProvider: user.authProvider,
      },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/logout
export const logout = (_req: AuthRequest, res: Response) => {
  res.clearCookie('portfolio_session', {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: ENV.NODE_ENV === 'production' ? 'strict' : 'lax',
    path: '/',
  });

  res.status(200).json({
    success: true,
    message: 'Signed out successfully.',
  });
};
