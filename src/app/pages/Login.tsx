import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Sparkles, Moon, Sun, LogIn } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

export function Login() {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  // Redirect to home if already logged in
  useEffect(() => {
    const userName = localStorage.getItem('daysync_user_name');
    if (userName && userName.trim() !== '') {
      navigate('/splash', { replace: true });
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem('daysync_user_name', name.trim());
      navigate('/splash');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 dark:from-gray-900 dark:via-purple-900 dark:to-pink-900 transition-colors duration-500">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 -left-20 w-72 h-72 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute top-40 -right-20 w-72 h-72 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70"
          animate={{
            x: [0, -50, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute -bottom-32 left-1/3 w-72 h-72 bg-blue-300 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-xl opacity-70"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 z-20 p-3 rounded-full bg-white/30 dark:bg-gray-800/30 backdrop-blur-md border border-white/50 dark:border-gray-700/50 hover:scale-110 transition-transform"
      >
        {isDark ? (
          <Sun className="w-6 h-6 text-yellow-400" />
        ) : (
          <Moon className="w-6 h-6 text-purple-600" />
        )}
      </button>

      {/* Login Form */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50 dark:border-gray-700/50">
            {/* Logo and Title */}
            <div className="text-center mb-8">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className="inline-block mb-4"
              >
                <Sparkles className="w-16 h-16 text-pink-500 dark:text-pink-400" />
              </motion.div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                DaySync ✨
              </h1>
              <p className="text-gray-600 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Your vibe, your schedule, your rules! 💖
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  What should we call you? 🌸
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-gray-700/50 border border-purple-200 dark:border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-white"
                  required
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                style={{ fontFamily: 'Quicksand, sans-serif' }}
              >
                <LogIn className="w-5 h-5" />
                Let's Go! 🚀
              </motion.button>
            </form>

            {/* Fun Messages */}
            <div className="mt-6 text-center space-y-2">
              <p className="text-xs text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                ✨ Track your day like a pro ✨
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                🎯 Earn rewards & level up 🎯
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                💪 Stay motivated & productive 💪
              </p>
            </div>
          </div>

          {/* Extra Fun Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-6 text-gray-600 dark:text-gray-300 text-sm"
            style={{ fontFamily: 'Quicksand, sans-serif' }}
          >
            Made with 💕 for students who slay 🔥
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}