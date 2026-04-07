import { motion } from 'motion/react';
import { Trophy, Flame, Star, Target, Crown, Zap, Award, Heart } from 'lucide-react';
import { useRewards } from '../contexts/RewardsContext';

interface Badge {
  id: string;
  icon: React.ReactNode;
  name: string;
  description: string;
  color: string;
  unlocked: boolean;
}

export function AchievementBadges() {
  const { badges: unlockedBadges } = useRewards();

  const allBadges: Badge[] = [
    {
      id: 'first_task',
      icon: <Star className="w-8 h-8" />,
      name: 'First Steps',
      description: 'Complete your first task',
      color: 'from-yellow-400 to-orange-400',
      unlocked: unlockedBadges.includes('first_task'),
    },
    {
      id: 'streak_3',
      icon: <Flame className="w-8 h-8" />,
      name: 'On Fire!',
      description: '3 day streak',
      color: 'from-red-400 to-pink-400',
      unlocked: unlockedBadges.includes('streak_3'),
    },
    {
      id: 'all_tasks_completed',
      icon: <Trophy className="w-8 h-8" />,
      name: 'Perfect Day',
      description: 'Complete all tasks in a day',
      color: 'from-purple-400 to-blue-400',
      unlocked: unlockedBadges.includes('all_tasks_completed'),
    },
    {
      id: 'early_bird',
      icon: <Crown className="w-8 h-8" />,
      name: 'Early Bird',
      description: 'Complete morning tasks',
      color: 'from-blue-400 to-cyan-400',
      unlocked: unlockedBadges.includes('early_bird'),
    },
    {
      id: 'night_owl',
      icon: <Zap className="w-8 h-8" />,
      name: 'Night Owl',
      description: 'Study past 10 PM',
      color: 'from-indigo-400 to-purple-400',
      unlocked: unlockedBadges.includes('night_owl'),
    },
    {
      id: 'week_warrior',
      icon: <Target className="w-8 h-8" />,
      name: 'Week Warrior',
      description: 'Complete 7 days straight',
      color: 'from-green-400 to-emerald-400',
      unlocked: unlockedBadges.includes('week_warrior'),
    },
    {
      id: 'level_10',
      icon: <Award className="w-8 h-8" />,
      name: 'Level Master',
      description: 'Reach Level 10',
      color: 'from-pink-400 to-rose-400',
      unlocked: unlockedBadges.includes('level_10'),
    },
    {
      id: 'hydration_hero',
      icon: <Heart className="w-8 h-8" />,
      name: 'Hydration Hero',
      description: 'Drink 8 glasses of water',
      color: 'from-cyan-400 to-blue-400',
      unlocked: unlockedBadges.includes('hydration_hero'),
    },
  ];

  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-purple-700">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6" style={{ fontFamily: 'Quicksand, sans-serif' }}>
        Achievements 🏆
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {allBadges.map((badge, index) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: badge.unlocked ? 1.05 : 1 }}
            className="relative"
          >
            <div
              className={`
                relative p-4 rounded-2xl text-center transition-all
                ${badge.unlocked 
                  ? `bg-gradient-to-br ${badge.color} text-white shadow-lg` 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                }
              `}
            >
              {/* Glow effect for unlocked badges */}
              {badge.unlocked && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${badge.color} rounded-2xl blur-xl opacity-50`}
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              )}

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  className="mb-2 flex items-center justify-center"
                  animate={badge.unlocked ? {
                    rotate: [0, 10, -10, 0],
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: badge.unlocked ? Infinity : 0,
                    repeatDelay: 3,
                  }}
                >
                  {badge.icon}
                </motion.div>

                {/* Name */}
                <h4 className="text-xs font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {badge.name}
                </h4>

                {/* Description */}
                <p className={`text-[10px] ${badge.unlocked ? 'opacity-90' : 'opacity-70'}`}>
                  {badge.description}
                </p>

                {/* Lock icon for locked badges */}
                {!badge.unlocked && (
                  <div className="absolute top-2 right-2">
                    <div className="w-5 h-5 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center text-xs">
                      🔒
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Progress */}
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Achievement Progress
          </span>
          <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
            {unlockedBadges.length}/{allBadges.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(unlockedBadges.length / allBadges.length) * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
}
