import { Link, useLocation } from 'react-router';
import { Home, Calendar, Plus, TrendingUp, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export function Navigation() {
  const location = useLocation();

  const links = [
    { to: '/home', icon: Home, label: 'Home' },
    { to: '/home/schedule', icon: Calendar, label: 'Schedule' },
    { to: '/home/add', icon: Plus, label: 'Add', special: true },
    { to: '/home/analytics', icon: TrendingUp, label: 'Stats' },
    { to: '/home/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-purple-200 dark:border-purple-700 shadow-2xl z-50">
      <div className="max-w-screen-xl mx-auto px-2">
        <div className="flex justify-around items-center h-20">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;
            const isSpecial = link.special;

            if (isSpecial) {
              // Floating Add Button
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-14 h-14 -mt-8 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 flex items-center justify-center shadow-lg"
                  >
                    <Icon className="w-7 h-7 text-white" />
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 blur-xl opacity-50 animate-pulse" />
                  </motion.div>
                </Link>
              );
            }

            return (
              <Link
                key={link.to}
                to={link.to}
                className="relative"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all ${
                    isActive
                      ? 'text-purple-600 dark:text-purple-400'
                      : 'text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'fill-purple-100 dark:fill-purple-900' : ''}`} />
                  <span className="text-xs font-medium" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {link.label}
                  </span>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-600 dark:bg-purple-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}