import { motion } from 'motion/react';
import { TrendingUp, Target, Award } from 'lucide-react';

interface QuickStatsProps {
  completed: number;
  total: number;
  streak?: number;
}

export function QuickStats({ completed, total, streak = 0 }: QuickStatsProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const getMotivationalMessage = () => {
    if (percentage >= 80) return "Amazing work! 🎉";
    if (percentage >= 50) return "Great progress! 💪";
    if (percentage >= 25) return "Keep it up! 🚀";
    return "Let's get started! ⭐";
  };

  return (
    <div className="grid grid-cols-3 gap-3">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white text-center shadow-lg"
      >
        <Target className="w-6 h-6 mx-auto mb-2" />
        <p className="text-2xl font-bold">{percentage}%</p>
        <p className="text-xs opacity-90">Progress</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white text-center shadow-lg"
      >
        <TrendingUp className="w-6 h-6 mx-auto mb-2" />
        <p className="text-2xl font-bold">{completed}</p>
        <p className="text-xs opacity-90">Done Today</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white text-center shadow-lg"
      >
        <Award className="w-6 h-6 mx-auto mb-2" />
        <p className="text-2xl font-bold">{streak}</p>
        <p className="text-xs opacity-90">Day Streak</p>
      </motion.div>
    </div>
  );
}
