import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Bell, 
  Droplet, 
  Calendar, 
  Sparkles, 
  Trophy, 
  Zap,
  Moon,
  Flame,
  Gift,
  ChevronRight,
  ChevronLeft,
  X
} from 'lucide-react';

interface WelcomeModalProps {
  onClose: () => void;
  isOpen?: boolean;
}

export function WelcomeModal({ onClose, isOpen = true }: WelcomeModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: Sparkles,
      gradient: 'from-purple-500 via-pink-500 to-blue-500',
      title: 'Welcome to DaySync! ✨',
      subtitle: 'Your vibe, your schedule, your rules! 💖',
      features: [
        { icon: Calendar, text: 'Plan your day like a CEO 💼', color: 'purple' },
        { icon: Zap, text: 'Track tasks in real-time ⚡', color: 'blue' },
        { icon: Bell, text: 'Never miss a lecture 📚', color: 'pink' },
      ],
    },
    {
      icon: Flame,
      gradient: 'from-orange-500 via-red-500 to-pink-500',
      title: 'Gamified & Addictive! 🔥',
      subtitle: 'Level up your productivity game!',
      features: [
        { icon: Trophy, text: 'Earn XP & level up with each task 🏆', color: 'yellow' },
        { icon: Gift, text: 'Unlock badges & achievements 🎖️', color: 'orange' },
        { icon: Flame, text: 'Build daily streaks for rewards 🔥', color: 'red' },
      ],
    },
    {
      icon: Moon,
      gradient: 'from-indigo-500 via-purple-500 to-pink-500',
      title: 'Gen-Z Vibes Only 💅',
      subtitle: 'Aesthetic, smooth, and super fun!',
      features: [
        { icon: Moon, text: 'Dark mode with neon aesthetics 🌙', color: 'indigo' },
        { icon: Sparkles, text: 'Swipe gestures & animations ✨', color: 'purple' },
        { icon: Droplet, text: 'Hydration tracker + cute mascot 💧', color: 'cyan' },
      ],
    },
    {
      icon: CheckCircle2,
      gradient: 'from-green-500 via-teal-500 to-blue-500',
      title: 'Ready to Slay? 🚀',
      subtitle: 'Let\'s crush your day together!',
      features: [
        { icon: Bell, text: 'Smart notifications & alarms 🔔', color: 'blue' },
        { icon: Calendar, text: 'Timeline view of your schedule 📅', color: 'teal' },
        { icon: CheckCircle2, text: 'Confetti celebrations on wins 🎉', color: 'green' },
      ],
    },
  ];

  const currentSlideData = slides[currentSlide];
  const isLastSlide = currentSlide === slides.length - 1;

  const nextSlide = () => {
    if (isLastSlide) {
      onClose();
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden relative"
      >
        {/* Skip Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>

        {/* Animated Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${currentSlideData.gradient} opacity-10`} />

        <div className="relative p-8">
          {/* Icon */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: 'spring', damping: 20 }}
              className="flex justify-center mb-6"
            >
              <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${currentSlideData.gradient} rounded-full shadow-lg`}>
                <currentSlideData.icon className="w-10 h-10 text-white" />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Title & Subtitle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center mb-8"
            >
              <h2 
                className="text-3xl font-bold text-gray-900 dark:text-white mb-2" 
                style={{ fontFamily: 'Quicksand, sans-serif' }}
              >
                {currentSlideData.title}
              </h2>
              <p 
                className="text-gray-600 dark:text-gray-400" 
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                {currentSlideData.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Features List */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`features-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, staggerChildren: 0.1 }}
              className="space-y-4 mb-8"
            >
              {currentSlideData.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className={`flex-shrink-0 w-10 h-10 bg-${feature.color}-100 dark:bg-${feature.color}-900/30 rounded-xl flex items-center justify-center`}>
                    <feature.icon className={`w-5 h-5 text-${feature.color}-600 dark:text-${feature.color}-400`} />
                  </div>
                  <div className="flex-1 pt-2">
                    <p 
                      className="text-sm font-medium text-gray-700 dark:text-gray-300" 
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {feature.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Page Indicators */}
          <div className="flex justify-center gap-2 mb-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? `w-8 bg-gradient-to-r ${currentSlideData.gradient}`
                    : 'w-2 bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {currentSlide > 0 && (
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={prevSlide}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold transition-all"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </motion.button>
            )}
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={nextSlide}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r ${currentSlideData.gradient} hover:shadow-lg text-white font-semibold transition-all ${
                currentSlide === 0 ? 'w-full' : ''
              }`}
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {isLastSlide ? 'Get Started! 🚀' : 'Next'}
              {!isLastSlide && <ChevronRight className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}