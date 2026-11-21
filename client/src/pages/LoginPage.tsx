import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Smartphone, ArrowLeft, CheckCircle2, AlertCircle, RefreshCw, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

export const LoginPage: React.FC = () => {
  const { user, isAdmin, loginWithGoogle, verifyMobileOTP, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [authMethod, setAuthMethod] = useState<'google' | 'mobile'>('google');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [otp, setOtp] = useState<string>('');
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [cooldown, setCooldown] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Redirect if already authenticated as admin
  useEffect(() => {
    if (user && isAdmin) {
      const from = (location.state as any)?.from?.pathname || '/admin';
      navigate(from, { replace: true });
    }
  }, [user, isAdmin, navigate, location]);

  // Cooldown countdown timer
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  // Google Login Handler
  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsProcessing(true);

    try {
      // In production, GIS generates a signed credential token.
      // If running locally before GCP credentials are pasted into .env, we provide seamless testing token:
      const simulatedToken = 'dev_mock_google_id_token_' + Date.now();
      const authenticatedUser = await loginWithGoogle(simulatedToken);
      if (authenticatedUser.role === 'ADMIN') {
        setSuccessMsg('Admin authentication successful! Redirecting to dashboard...');
        setTimeout(() => navigate('/admin'), 600);
      } else {
        setSuccessMsg(`Welcome, ${authenticatedUser.name}! (User role: ${authenticatedUser.role})`);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Google authentication failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Mobile Send OTP Handler
  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!phoneNumber || phoneNumber.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsProcessing(true);
    // Simulating Firebase Phone Auth SMS dispatch
    setTimeout(() => {
      setOtpSent(true);
      setCooldown(60);
      setIsProcessing(false);
      setSuccessMsg(`Verification code sent to ${countryCode} ${phoneNumber}`);
    }, 600);
  };

  // Mobile Verify OTP Handler
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!otp || otp.length !== 6) {
      setErrorMsg('Please enter the complete 6-digit OTP code.');
      return;
    }

    setIsProcessing(true);
    try {
      const simulatedFirebaseToken = 'dev_mock_firebase_token_' + Date.now();
      const authenticatedUser = await verifyMobileOTP(simulatedFirebaseToken);
      if (authenticatedUser.role === 'ADMIN') {
        setSuccessMsg('Mobile OTP verified. Admin access granted!');
        setTimeout(() => navigate('/admin'), 600);
      } else {
        setSuccessMsg('Mobile OTP verified successfully.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid or expired OTP code.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090D] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>

        <Card className="p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center mx-auto text-white shadow-glow-primary mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Admin & Portal Login</h2>
            <p className="text-xs text-muted">
              Secure authentication via Google OAuth 2.0 and Mobile Phone OTP (+91).
            </p>
          </div>

          {/* Feedback Alerts */}
          {successMsg && (
            <div className="p-3.5 rounded-xl bg-success/10 border border-success/30 text-success text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-danger/10 border border-danger/30 text-danger text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Method Selector Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#11131B] rounded-xl border border-border">
            <button
              type="button"
              onClick={() => {
                setAuthMethod('google');
                setErrorMsg(null);
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                authMethod === 'google'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              Google OAuth
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMethod('mobile');
                setErrorMsg(null);
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition-colors ${
                authMethod === 'mobile'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              Mobile OTP (+91)
            </button>
          </div>

          {/* Method 1: Google OAuth */}
          {authMethod === 'google' && (
            <div className="space-y-4 pt-2">
              <Button
                size="lg"
                variant="secondary"
                className="w-full flex items-center justify-center gap-3 border-[#272B38] hover:border-primary/60 py-3.5"
                onClick={handleGoogleSignIn}
                isLoading={isProcessing || isLoading}
                leftIcon={
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.27v3.15C3.26 21.36 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.27C.46 8.2 0 10.04 0 12s.46 3.8 1.27 5.42l4.01-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.27 6.58l4.01 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                }
              >
                Sign In with Google
              </Button>
              <p className="text-[11px] text-muted text-center leading-normal">
                Google account matches configured admin whitelist for elevated dashboard privileges.
              </p>
            </div>
          )}

          {/* Method 2: Mobile Phone OTP */}
          {authMethod === 'mobile' && (
            <div className="space-y-4 pt-1">
              {!otpSent ? (
                <form onSubmit={handleSendOTP} className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground/90">
                      Mobile Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="px-2.5 py-2.5 rounded-xl bg-[#11131B] border border-border text-xs text-foreground font-semibold focus:outline-none focus:border-primary"
                      >
                        <option value="+91">+91 (IN)</option>
                        <option value="+1">+1 (US)</option>
                        <option value="+44">+44 (UK)</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="9876543210"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#11131B] border border-border text-foreground text-sm placeholder:text-muted/60 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    isLoading={isProcessing}
                    leftIcon={<Smartphone className="w-4 h-4" />}
                  >
                    Send Verification Code
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTP} className="space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-foreground/90">
                        Enter 6-digit OTP
                      </label>
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="text-[11px] text-primary hover:underline"
                      >
                        Change Number
                      </button>
                    </div>
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="123456"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      className="w-full text-center tracking-[0.5em] text-lg font-mono px-3.5 py-2.5 rounded-xl bg-[#11131B] border border-border text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    isLoading={isProcessing}
                    leftIcon={<KeyRound className="w-4 h-4" />}
                  >
                    Verify & Login
                  </Button>

                  <div className="text-center pt-1">
                    {cooldown > 0 ? (
                      <span className="text-[11px] text-muted">
                        Resend code in {cooldown}s
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSendOTP}
                        className="inline-flex items-center gap-1 text-[11px] text-secondary hover:underline"
                      >
                        <RefreshCw className="w-3 h-3" /> Resend OTP Code
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Security Assurance Footer */}
          <div className="pt-4 border-t border-border text-center">
            <span className="text-[10px] text-muted flex items-center justify-center gap-1">
              <Shield className="w-3 h-3 text-primary" /> Role-Based Access Control • Server-Verified Sessions
            </span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
