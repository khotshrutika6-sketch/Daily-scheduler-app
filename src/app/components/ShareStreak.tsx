import { motion } from 'motion/react';
import { Share2, Download, Instagram, Twitter, X } from 'lucide-react';
import { useRef } from 'react';

interface ShareStreakProps {
  show: boolean;
  streak: number;
  level: number;
  points: number;
  onClose: () => void;
}

export function ShareStreak({ show, streak, level, points, onClose }: ShareStreakProps) {
  const shareCardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!shareCardRef.current) return;

    // In a real app, you'd use html2canvas or similar
    // For now, we'll just show a notification
    alert('Download feature coming soon! 📸');
  };

  const handleShareInstagram = () => {
    // Instagram doesn't have a direct share URL, so we'll copy text
    const text = `🔥 ${streak} Day Streak! Level ${level} 🏆\n\nI'm crushing my goals with DaySync! 💯\n#DaySync #ProductivityKing #StudyGoals`;
    
    navigator.clipboard.writeText(text).then(() => {
      alert('Caption copied! Open Instagram and paste it with your screenshot! 📱');
    });
  };

  const handleShareTwitter = () => {
    const text = `🔥 ${streak} Day Streak! Level ${level} 🏆\n\nI'm crushing my goals with DaySync! 💯`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>
            Share Your Progress! 🎉
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Shareable Card */}
        <div
          ref={shareCardRef}
          className="bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-2xl p-6 mb-6 text-white text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            🔥
          </motion.div>
          <h3 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
            {streak} Day Streak!
          </h3>
          <p className="text-xl opacity-90 mb-4">Level {level} 🏆</p>
          <div className="flex justify-center gap-4 text-sm">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="font-semibold">{points}</p>
              <p className="opacity-80">Points</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="font-semibold">{level}</p>
              <p className="opacity-80">Level</p>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-80" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Crushing goals with DaySync! 💯
          </p>
        </div>

        {/* Share Options */}
        <div className="space-y-3">
          <button
            onClick={handleShareInstagram}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl py-3 font-semibold hover:shadow-lg transition-all"
          >
            <Instagram className="w-5 h-5" />
            Share to Instagram Story
          </button>
          
          <button
            onClick={handleShareTwitter}
            className="w-full flex items-center justify-center gap-3 bg-blue-500 text-white rounded-xl py-3 font-semibold hover:shadow-lg transition-all"
          >
            <Twitter className="w-5 h-5" />
            Share to Twitter
          </button>
          
          <button
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-3 bg-gray-600 dark:bg-gray-700 text-white rounded-xl py-3 font-semibold hover:shadow-lg transition-all"
          >
            <Download className="w-5 h-5" />
            Download Image
          </button>
        </div>
      </motion.div>
    </div>
  );
}
