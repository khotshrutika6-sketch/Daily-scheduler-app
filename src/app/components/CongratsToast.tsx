import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, Zap } from 'lucide-react';
import { useEffect } from 'react';
import { getRandomTaskCompletion } from '../utils/genZMessages';

interface CongratsToastProps {
  show: boolean;
  message: string;
  points: number;
  onClose: () => void;
}

export function CongratsToast({ show, message, points, onClose }: CongratsToastProps) {
  const randomMessage = getRandomTaskCompletion();

  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
          style={{ fontFamily: 'Quicksand, sans-serif' }}
        >
          <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-2xl shadow-2xl p-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl px-6 py-4 flex items-center gap-4 relative overflow-hidden">
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-100/50 via-purple-100/50 to-blue-100/50 dark:from-pink-900/20 dark:via-purple-900/20 dark:to-blue-900/20"
                animate={{
                  x: ['0%', '100%', '0%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Sparkle animations */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${20 + i * 15}%`,
                    top: '50%',
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                >
                  <Star className="w-3 h-3 text-yellow-400" fill="currentColor" />
                </motion.div>
              ))}

              {/* Content */}
              <div className="relative z-10 flex items-center gap-4">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                >
                  <Sparkles className="w-8 h-8 text-pink-500" />
                </motion.div>

                <div className="flex-1">
                  <p className="font-bold text-gray-900 dark:text-white text-lg mb-1">
                    {randomMessage}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {message}
                  </p>
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-full font-bold"
                >
                  <Zap className="w-4 h-4" />
                  <span>+{points}</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}