import admin from 'firebase-admin';
import { ENV } from './env.js';

let firebaseApp: admin.app.App | null = null;
const isFirebaseConfigured = Boolean(
  ENV.FIREBASE_PROJECT_ID && ENV.FIREBASE_CLIENT_EMAIL && ENV.FIREBASE_PRIVATE_KEY
);

if (isFirebaseConfigured) {
  try {
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: ENV.FIREBASE_PROJECT_ID,
        clientEmail: ENV.FIREBASE_CLIENT_EMAIL,
        privateKey: ENV.FIREBASE_PRIVATE_KEY,
      }),
    });
    console.log('[Firebase] Admin SDK initialized successfully.');
  } catch (err: any) {
    console.error('[Firebase] Failed to initialize Admin SDK:', err.message);
  }
} else {
  console.warn('[Firebase] Firebase admin credentials not fully configured. Phone OTP verification will run in test/development mode.');
}

export { admin, firebaseApp, isFirebaseConfigured };
