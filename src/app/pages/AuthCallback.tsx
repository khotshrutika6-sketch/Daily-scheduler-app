import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export function AuthCallback() {
  const navigate = useNavigate();
  const { user, loading, verifyEmailLink } = useAuth();

  useEffect(() => {
    // Verify email link if present
    verifyEmailLink();
  }, [verifyEmailLink]);

  useEffect(() => {
    if (!loading) {
      if (user) {
        // User is authenticated, go to splash/onboarding
        navigate('/splash', { replace: true });
      } else {
        // No user yet, stay here to process email link
        // After a timeout, redirect to login if still no user
        const timeout = setTimeout(() => {
          if (!user) {
            navigate('/', { replace: true });
          }
        }, 1000);
        
        return () => clearTimeout(timeout);
      }
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        <Loader2 className="w-16 h-16 text-white animate-spin mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
          Setting things up... ✨
        </h2>
        <p className="text-white/80" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Just a moment while we get you ready!
        </p>
      </motion.div>
    </div>
  );
}