import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../components/ui/input-otp';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

export function VerifyOTP() {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyOTP, signInWithOTP } = useAuth();
  
  const email = location.state?.email || '';

  useEffect(() => {
    if (!email) {
      navigate('/');
      return;
    }

    // Countdown timer for resend
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [email, navigate]);

  useEffect(() => {
    // Auto-submit when 6 digits are entered
    if (otp.length === 6) {
      handleVerify();
    }
  }, [otp]);

  const handleVerify = async () => {
    if (otp.length !== 6) {
      toast.error('Please enter the complete 6-digit code');
      return;
    }

    try {
      setLoading(true);
      const { error } = await verifyOTP(email, otp);
      
      if (error) {
        toast.error(error.message || 'Invalid OTP code. Please try again.');
        setOtp('');
      } else {
        toast.success('Successfully verified! Welcome to DaySync! 🎉');
        // Auth state change will automatically redirect via AuthCallback
      }
    } catch (error: any) {
      toast.error(error.message || 'Verification failed');
      setOtp('');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    try {
      setLoading(true);
      const { error } = await signInWithOTP(email);
      
      if (error) {
        toast.error(error.message || 'Failed to resend OTP');
      } else {
        toast.success('New OTP sent to your email! 📧');
        setCountdown(60);
        setCanResend(false);
        setOtp('');
        
        // Restart countdown
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              setCanResend(true);
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 transition-colors duration-500">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-blue-300 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-64 h-64 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70"
          animate={{
            scale: [1, 1.3, 1],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Back Button */}
          <button
            onClick={() => navigate('/')}
            className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span style={{ fontFamily: 'Poppins, sans-serif' }}>Back to login</span>
          </button>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50 dark:border-gray-700/50">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg"
              >
                <Mail className="w-10 h-10 text-white" />
              </motion.div>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h1 
                className="text-3xl font-bold text-gray-900 dark:text-white mb-2" 
                style={{ fontFamily: 'Quicksand, sans-serif' }}
              >
                Check Your Email ✉️
              </h1>
              <p 
                className="text-gray-600 dark:text-gray-300" 
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                We sent a 6-digit code to
              </p>
              <p 
                className="text-purple-600 dark:text-purple-400 font-semibold mt-1" 
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {email}
              </p>
            </div>

            {/* OTP Input */}
            <div className="mb-6">
              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                  disabled={loading}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} className="w-12 h-14 text-xl border-2 border-purple-200 dark:border-purple-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-400" />
                    <InputOTPSlot index={1} className="w-12 h-14 text-xl border-2 border-purple-200 dark:border-purple-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-400" />
                    <InputOTPSlot index={2} className="w-12 h-14 text-xl border-2 border-purple-200 dark:border-purple-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-400" />
                    <InputOTPSlot index={3} className="w-12 h-14 text-xl border-2 border-purple-200 dark:border-purple-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-400" />
                    <InputOTPSlot index={4} className="w-12 h-14 text-xl border-2 border-purple-200 dark:border-purple-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-400" />
                    <InputOTPSlot index={5} className="w-12 h-14 text-xl border-2 border-purple-200 dark:border-purple-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-400" />
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </div>

            {/* Status Message */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center gap-2 mb-4 text-purple-600 dark:text-purple-400"
              >
                <Loader2 className="w-5 h-5 animate-spin" />
                <span style={{ fontFamily: 'Poppins, sans-serif' }}>Verifying...</span>
              </motion.div>
            )}

            {/* Resend Code */}
            <div className="text-center mb-6">
              {canResend ? (
                <button
                  onClick={handleResend}
                  disabled={loading}
                  className="text-purple-600 dark:text-purple-400 font-semibold hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Resend OTP 🔄
                </button>
              ) : (
                <p className="text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Resend code in <span className="font-semibold text-purple-600 dark:text-purple-400">{countdown}s</span>
                </p>
              )}
            </div>

            {/* Info */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-200 dark:border-blue-700">
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Didn't receive the code?
                  </p>
                  <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    <li>• Check your spam/junk folder 📂</li>
                    <li>• Make sure the email is correct ✅</li>
                    <li>• Wait a few moments for delivery ⏱️</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
