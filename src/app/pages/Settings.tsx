import { useState, useEffect } from 'react';
import { useOutletContext, useNavigate } from 'react-router';
import { Settings as SettingsIcon, User, Bell, Volume2, Droplet, RotateCcw, Trophy, Sparkles, Award, LogOut } from 'lucide-react';
import { storage } from '../utils/storage';
import { requestNotificationPermission } from '../utils/notifications';
import { ThemeToggle } from '../components/ThemeToggle';
import { useRewards } from '../contexts/RewardsContext';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

interface OutletContext {
  onResetSchedule: () => void;
}

export function Settings() {
  const { onResetSchedule } = useOutletContext<OutletContext>();
  const navigate = useNavigate();
  const { signOut, user: authUser } = useAuth();
  const { points, level, badges } = useRewards();
  const [user, setUser] = useState({ name: 'Student', email: '' });
  const [settings, setSettings] = useState({
    notificationsEnabled: true,
    alarmsEnabled: true,
    hydrationReminders: true,
    soundEnabled: true,
  });

  useEffect(() => {
    const savedUser = storage.getUser();
    if (authUser?.email) {
      savedUser.email = authUser.email;
    }
    setUser(savedUser);
    setSettings(storage.getSettings());
  }, [authUser]);

  const handleUserUpdate = (field: string, value: string) => {
    const newUser = { ...user, [field]: value };
    setUser(newUser);
    storage.saveUser(newUser);
  };

  const handleSettingToggle = async (field: string, value: boolean) => {
    if (field === 'notificationsEnabled' && value) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        alert('Please enable notifications in your browser settings');
        return;
      }
    }

    const newSettings = { ...settings, [field]: value };
    setSettings(newSettings);
    storage.saveSettings(newSettings);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset your daily schedule? This will clear all completed tasks.')) {
      onResetSchedule();
      alert('Schedule has been reset!');
    }
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      signOut();
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-pink-900 pb-20 transition-colors duration-500">
      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <SettingsIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Settings ⚙️</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>Customize your vibe ✨</p>
        </div>

        {/* Rewards Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 dark:from-yellow-900/30 dark:via-pink-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg p-6 mb-6 border-2 border-purple-200 dark:border-purple-700"
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Your Achievements 🏆</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-xl p-4 text-center">
              <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{points}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>Total Points</div>
            </div>
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-xl p-4 text-center">
              <Award className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{level}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>Current Level</div>
            </div>
          </div>

          <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4">
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Badges Earned ({badges.length}) 🎖️
            </div>
            <div className="flex flex-wrap gap-2">
              {badges.length === 0 ? (
                <p className="text-xs text-gray-500 dark:text-gray-400">Complete tasks to earn badges!</p>
              ) : (
                badges.map((badge, i) => (
                  <span key={i} className="bg-gradient-to-r from-pink-200 to-purple-200 dark:from-pink-900 dark:to-purple-900 px-3 py-1 rounded-full text-xs font-semibold text-gray-800 dark:text-white">
                    {badge === 'all_tasks_completed' ? '🌟 All Done' : badge}
                  </span>
                ))
              )}
            </div>
          </div>
        </motion.div>

        {/* Theme Toggle */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-md p-6 mb-6 border border-purple-100 dark:border-purple-700">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-4" style={{ fontFamily: 'Quicksand, sans-serif' }}>Appearance 🎨</h2>
          <ThemeToggle />
        </div>

        {/* User Profile */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-md p-6 mb-6 border border-purple-100 dark:border-purple-700">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-pink-600 dark:text-pink-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Profile 💖</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>Name</label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => handleUserUpdate('name', e.target.value)}
                className="w-full px-4 py-2 border border-purple-200 dark:border-purple-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                College Name
              </label>
              <input
                type="text"
                value={user.college}
                onChange={(e) => handleUserUpdate('college', e.target.value)}
                className="w-full px-4 py-2 border border-purple-200 dark:border-purple-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-md p-6 mb-6 border border-purple-100 dark:border-purple-700">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Notifications & Alerts 🔔</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200" style={{ fontFamily: 'Poppins, sans-serif' }}>Push Notifications</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Receive activity reminders</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={(e) => handleSettingToggle('notificationsEnabled', e.target.checked)}
                className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200" style={{ fontFamily: 'Poppins, sans-serif' }}>Alarm Sounds</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Play sound for important tasks</p>
              </div>
              <input
                type="checkbox"
                checked={settings.alarmsEnabled}
                onChange={(e) => handleSettingToggle('alarmsEnabled', e.target.checked)}
                className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200" style={{ fontFamily: 'Poppins, sans-serif' }}>Sound Effects</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Enable audio feedback</p>
              </div>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => handleSettingToggle('soundEnabled', e.target.checked)}
                className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Hydration */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-md p-6 mb-6 border border-purple-100 dark:border-purple-700">
          <div className="flex items-center gap-2 mb-4">
            <Droplet className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Hydration 💧</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200" style={{ fontFamily: 'Poppins, sans-serif' }}>Hydration Reminders</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Remind every 30 minutes</p>
            </div>
            <input
              type="checkbox"
              checked={settings.hydrationReminders}
              onChange={(e) => handleSettingToggle('hydrationReminders', e.target.checked)}
              className="w-5 h-5 text-cyan-600 rounded focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-md p-6 mb-6 border border-purple-100 dark:border-purple-700">
          <div className="flex items-center gap-2 mb-4">
            <RotateCcw className="w-5 h-5 text-red-600 dark:text-red-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Actions 🔄</h2>
          </div>
          <button
            onClick={handleReset}
            className="w-full bg-gradient-to-r from-red-400 to-pink-400 hover:from-red-500 hover:to-pink-500 text-white py-3 px-6 rounded-xl font-medium transition-all shadow-md"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Reset Daily Schedule
          </button>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            This will clear all completed tasks and reset your progress for today
          </p>
        </div>

        {/* Logout */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-md p-6 mb-6 border border-purple-100 dark:border-purple-700">
          <div className="flex items-center gap-2 mb-4">
            <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Logout 🚪</h2>
          </div>
          <button
            onClick={handleLogout}
            className="w-full bg-gradient-to-r from-red-400 to-pink-400 hover:from-red-500 hover:to-pink-500 text-white py-3 px-6 rounded-xl font-medium transition-all shadow-md"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Logout
          </button>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            This will log you out of DaySync
          </p>
        </div>

        {/* App Info */}
        <div className="mt-6 text-center">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300" style={{ fontFamily: 'Quicksand, sans-serif' }}>DaySync ✨ - Student Planner</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Made with 💕 for students who slay! 🔥</p>
        </div>
      </div>
    </div>
  );
}