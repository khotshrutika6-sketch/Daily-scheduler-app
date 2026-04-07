import { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Share2 } from 'lucide-react';
import { WeeklyProgress } from '../components/WeeklyProgress';
import { AchievementBadges } from '../components/AchievementBadges';
import { ShareStreak } from '../components/ShareStreak';
import { useRewards } from '../contexts/RewardsContext';
import { AnimatedBackground } from '../components/AnimatedBackground';

export function Analytics() {
  const { points, level, badges } = useRewards();
  const [showShareModal, setShowShareModal] = useState(false);
  const streak = 5; // This would come from context in a real app

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-[#0a0118] dark:via-[#1a0b2e] dark:to-[#0a0118] pb-20 transition-colors duration-500 overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-4xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                Your Stats 📊
              </h1>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowShareModal(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Share2 className="w-4 h-4" />
              Share
            </motion.button>
          </div>
          <p className="text-gray-600 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Track your productivity journey! 🚀
          </p>
        </motion.div>

        {/* Current Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-4 text-white text-center shadow-lg"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl mb-2"
            >
              🔥
            </motion.div>
            <div className="text-2xl font-bold">{streak}</div>
            <div className="text-sm opacity-90">Day Streak</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 text-white text-center shadow-lg"
          >
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-2xl font-bold">{level}</div>
            <div className="text-sm opacity-90">Level</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-4 text-white text-center shadow-lg"
          >
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-2xl font-bold">{points}</div>
            <div className="text-sm opacity-90">Points</div>
          </motion.div>
        </div>

        {/* Weekly Progress Graph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <WeeklyProgress />
        </motion.div>

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <AchievementBadges />
        </motion.div>

        {/* Motivational Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl px-6 py-4 shadow-lg">
            <p className="text-lg font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              Keep crushing it! You're doing amazing! 💪✨
            </p>
          </div>
        </motion.div>
      </div>

      {/* Share Modal */}
      <ShareStreak
        show={showShareModal}
        streak={streak}
        level={level}
        points={points}
        onClose={() => setShowShareModal(false)}
      />
    </div>
  );
}
