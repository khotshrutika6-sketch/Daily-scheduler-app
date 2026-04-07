import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motivationalQuotes } from '../utils/genZMessages';

export function MotivationCard() {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    // Select a quote based on the day to keep it consistent throughout the day
    const dayOfYear = Math.floor(
      (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    setQuote(motivationalQuotes[dayOfYear % motivationalQuotes.length]);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-lg p-4 text-white shadow-lg"
    >
      <div className="flex items-start gap-3">
        <motion.div
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Sparkles className="w-6 h-6 flex-shrink-0" />
        </motion.div>
        <div>
          <p className="text-sm font-medium opacity-90 mb-1">Daily Motivation</p>
          <p className="text-base font-medium italic">{quote}</p>
        </div>
      </div>
    </motion.div>
  );
}