import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';

const data = [
  { day: 'Mon', completed: 12, total: 18 },
  { day: 'Tue', completed: 15, total: 18 },
  { day: 'Wed', completed: 18, total: 18 },
  { day: 'Thu', completed: 14, total: 18 },
  { day: 'Fri', completed: 16, total: 18 },
  { day: 'Sat', completed: 10, total: 12 },
  { day: 'Sun', completed: 8, total: 10 },
];

export function WeeklyProgress() {
  const totalCompleted = data.reduce((sum, day) => sum + day.completed, 0);
  const totalTasks = data.reduce((sum, day) => sum + day.total, 0);
  const weeklyPercentage = Math.round((totalCompleted / totalTasks) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-purple-700"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1" style={{ fontFamily: 'Quicksand, sans-serif' }}>
            Weekly Progress 📊
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            You're crushing it this week! 🔥
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
            {weeklyPercentage}%
          </div>
          <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+12%</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8A2BE2" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8A2BE2" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis 
              dataKey="day" 
              stroke="currentColor"
              className="text-gray-600 dark:text-gray-300"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="currentColor"
              className="text-gray-600 dark:text-gray-300"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid #8A2BE2',
                borderRadius: '12px',
                padding: '8px',
              }}
              labelStyle={{ color: '#000' }}
            />
            <Area 
              type="monotone" 
              dataKey="completed" 
              stroke="#8A2BE2" 
              strokeWidth={3}
              fill="url(#colorCompleted)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {totalCompleted}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">
            Completed
          </div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-xl">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {totalTasks}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">
            Total Tasks
          </div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            7
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">
            Days Active
          </div>
        </div>
      </div>
    </motion.div>
  );
}
