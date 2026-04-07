import { motion } from 'motion/react';
import { Trophy, Star, Sparkles, Gift, Zap } from 'lucide-react';
import { useRewards } from '../contexts/RewardsContext';
import { useEffect, useState } from 'react';
import { getRandomCelebration } from '../utils/genZMessages';

interface CelebrationModalProps {
  onClose: () => void;
}

export function CelebrationModal({ onClose }: CelebrationModalProps) {
  const { addPoints, addBadge, points, level } = useRewards();
  const [message] = useState(() => getRandomCelebration());
  const pointsEarned = 50;

  useEffect(() => {
    addPoints(pointsEarned);
    addBadge('all_tasks_completed');
  }, []);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-800 dark:via-purple-900 dark:to-pink-900 rounded-3xl shadow-2xl max-w-md w-full p-8 text-center relative overflow-hidden border-4 border-white/50 dark:border-purple-500/30"
        style={{ fontFamily: 'Quicksand, sans-serif' }}
      >
        {/* Confetti particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: ['#ff69b4', '#9370db', '#87ceeb', '#ffd700', '#ff1493'][i % 5],
              left: `${Math.random() * 100}%`,
              top: `-10%`,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, Math.random() * 100 - 50],
              rotate: [0, Math.random() * 360],
              opacity: [1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Floating particles */}
        <motion.div
          className="absolute top-10 left-10"
          animate={{ y: [0, -20, 0], rotate: [0, 360] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
        </motion.div>
        <motion.div
          className="absolute top-20 right-10"
          animate={{ y: [0, -15, 0], rotate: [0, -360] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <Sparkles className="w-5 h-5 text-purple-400" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-16"
          animate={{ y: [0, -10, 0], rotate: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Star className="w-4 h-4 text-pink-400" fill="currentColor" />
        </motion.div>

        {/* Trophy icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, repeat: Infinity, repeatDelay: 1 }}
          className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-yellow-400 via-pink-400 to-purple-500 rounded-full mb-4 shadow-lg"
        >
          <Trophy className="w-12 h-12 text-white" />
        </motion.div>

        {/* Message */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-3"
        >
          YAAAS! 🎉✨
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4"
        >
          {message}
        </motion.p>

        {/* Rewards Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl p-6 mb-6 border-2 border-purple-200 dark:border-purple-700"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Gift className="w-6 h-6 text-pink-500" />
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Rewards Unlocked!</h3>
          </div>
          
          <div className="space-y-3">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-between bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 rounded-xl p-3"
            >
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-300" />
                <span className="font-semibold text-gray-800 dark:text-white">Points Earned</span>
              </div>
              <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-300">+{pointsEarned}</span>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-between bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-xl p-3"
            >
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-purple-600 dark:text-purple-300" />
                <span className="font-semibold text-gray-800 dark:text-white">Total Points</span>
              </div>
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-300">{points}</span>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-xl p-3 text-center"
            >
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Current Level</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Level {level} 🌟
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Motivational quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 dark:from-pink-900/30 dark:via-purple-900/30 dark:to-blue-900/30 rounded-xl p-4 mb-6"
        >
          <p className="text-sm text-gray-700 dark:text-gray-200 italic">
            "You're not just doing tasks, you're building your future! Keep shining! ✨"
          </p>
        </motion.div>

        {/* Close button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all shadow-lg"
        >
          Slay Another Day! 🚀💖
        </motion.button>
      </motion.div>
    </div>
  );
}