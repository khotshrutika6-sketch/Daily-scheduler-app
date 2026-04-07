import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Mail, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signInWithOTP } = useAuth();
  const [resending, setResending] = useState(false);
  
  const email = location.state?.email || '';

  const handleResend = async () => {
    if (!email) return;

    try {
      setResending(true);
      await signInWithOTP(email);
      alert('New sign-in link sent to your email! 📧');
    } catch (error: any) {
      alert(error.message || 'Failed to resend email');
    } finally {
      setResending(false);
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
                  rotate: [0, 5, -5, 0],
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
                className="text-gray-600 dark:text-gray-300 mb-4" 
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                We sent a magic sign-in link to
              </p>
              <p 
                className="text-purple-600 dark:text-purple-400 font-semibold mb-6" 
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {email}
              </p>
              
              <div className="flex items-start gap-3 text-left bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-2xl p-4 mb-6">
                <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    How it works:
                  </p>
                  <ol className="text-xs text-gray-700 dark:text-gray-300 space-y-1.5" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    <li>1️⃣ Open your email inbox</li>
                    <li>2️⃣ Find the email from DaySync</li>
                    <li>3️⃣ Click the magic link inside</li>
                    <li>4️⃣ You'll be automatically signed in! ✨</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Resend Link */}
            <div className="text-center mb-6">
              <button
                onClick={handleResend}
                disabled={resending || !email}
                className="text-purple-600 dark:text-purple-400 font-semibold hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {resending ? 'Sending...' : 'Resend sign-in link 🔄'}
              </button>
            </div>

            {/* Info */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-200 dark:border-blue-700">
              <div className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Didn't receive the email?
                  </p>
                  <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    <li>• Check your spam/junk folder 📂</li>
                    <li>• Make sure the email is correct ✅</li>
                    <li>• Wait a few moments for delivery ⏱️</li>
                    <li>• Try resending the link 🔁</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Extra Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
              💡 The link works only once and expires in 60 minutes
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}