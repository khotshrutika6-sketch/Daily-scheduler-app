import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface MascotProps {
  mood?: 'happy' | 'excited' | 'thinking' | 'celebrate';
}

export function Mascot({ mood = 'happy' }: MascotProps) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  const getMascotEmoji = () => {
    switch (mood) {
      case 'excited':
        return '🎉';
      case 'thinking':
        return '🤔';
      case 'celebrate':
        return '🏆';
      default:
        return '✨';
    }
  };

  const getMascotMessage = () => {
    switch (mood) {
      case 'excited':
        return "Let's gooo! 🔥";
      case 'thinking':
        return 'Hmm... planning! 💭';
      case 'celebrate':
        return 'You crushed it! 🎊';
      default:
        return 'You got this! 💪';
    }
  };

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', damping: 15, stiffness: 200 }}
      className="fixed bottom-24 right-6 z-40 pointer-events-none"
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        {/* Mascot body */}
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse" />
          
          {/* Main character */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="relative bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 dark:from-purple-600 dark:via-pink-600 dark:to-blue-600 rounded-full w-16 h-16 flex items-center justify-center shadow-2xl cursor-pointer pointer-events-auto"
          >
            <span className="text-3xl">{getMascotEmoji()}</span>
            
            {/* Eyes */}
            <div className="absolute top-5 left-4 flex gap-2">
              <motion.div
                animate={{ scaleY: blink ? 0.1 : 1 }}
                transition={{ duration: 0.1 }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
              <motion.div
                animate={{ scaleY: blink ? 0.1 : 1 }}
                transition={{ duration: 0.1 }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </div>

        {/* Speech bubble */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute -left-32 top-2 pointer-events-auto"
        >
          <div className="bg-white dark:bg-gray-800 px-3 py-2 rounded-2xl shadow-lg border-2 border-purple-300 dark:border-purple-600 relative">
            <p className="text-xs font-semibold text-gray-900 dark:text-white whitespace-nowrap" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              {getMascotMessage()}
            </p>
            {/* Arrow */}
            <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-purple-300 dark:border-l-purple-600" />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
