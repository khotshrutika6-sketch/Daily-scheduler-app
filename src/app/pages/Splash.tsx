import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { WelcomeModal } from '../components/WelcomeModal';

export function Splash() {
  const navigate = useNavigate();
  const { user, isNewUser, markOnboardingComplete, loading } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Check authentication
    if (!loading) {
      if (!user) {
        // Not authenticated, redirect to login
        navigate('/', { replace: true });
        return;
      }

      // User is authenticated
      const timer = setTimeout(() => {
        if (isNewUser) {
          // Show onboarding for new users
          setShowOnboarding(true);
        } else {
          // Existing user, go straight to home
          navigate('/home', { replace: true });
        }
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [navigate, user, isNewUser, loading]);

  const handleOnboardingClose = () => {
    setShowOnboarding(false);
    markOnboardingComplete();
    navigate('/home', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center overflow-hidden relative">
      {/* Animated background elements */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          {i % 3 === 0 ? (
            <Sparkles className="w-4 h-4 text-white" />
          ) : i % 3 === 1 ? (
            <Heart className="w-4 h-4 text-white" />
          ) : (
            <Star className="w-4 h-4 text-white" fill="white" />
          )}
        </motion.div>
      ))}

      <div className="text-center relative z-10">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <Sparkles className="w-20 h-20 text-white" />
            </motion.div>
            <motion.div
              className="absolute -top-2 -right-2"
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <Star className="w-8 h-8 text-yellow-300" fill="currentColor" />
            </motion.div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl font-bold text-white mb-2"
          style={{ fontFamily: 'Quicksand, sans-serif' }}
        >
          DaySync ✨
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-white text-xl mb-4"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Your Vibe, Your Schedule 💖
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ delay: 0.9 }}
          className="text-white text-lg italic"
          style={{ fontFamily: 'Quicksand, sans-serif' }}
        >
          Slay your day, every day! 🔥
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8"
        >
          <div className="inline-flex space-x-2">
            <motion.div
              className="w-3 h-3 bg-white rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.div
              className="w-3 h-3 bg-white rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
              className="w-3 h-3 bg-white rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Welcome Modal for New Users */}
      {showOnboarding && <WelcomeModal onClose={handleOnboardingClose} />}
    </div>
  );
}