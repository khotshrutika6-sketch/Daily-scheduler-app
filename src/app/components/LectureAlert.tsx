import { useEffect, useState } from 'react';
import { X, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Task } from '../data/scheduleData';

interface LectureAlertProps {
  show: boolean;
  task: Task | null;
  onClose: () => void;
}

export function LectureAlert({ show, task, onClose }: LectureAlertProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (show) {
      setProgress(100);
      const duration = 10000; // 10 seconds
      const interval = 50;
      const decrement = (interval / duration) * 100;

      const timer = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev - decrement;
          if (newProgress <= 0) {
            clearInterval(timer);
            onClose();
            return 0;
          }
          return newProgress;
        });
      }, interval);

      return () => clearInterval(timer);
    }
  }, [show, onClose]);

  if (!task) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] w-[90%] max-w-md"
        >
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white dark:border-gray-800">
            {/* Progress bar */}
            <div className="h-1 bg-white/30">
              <div
                className="h-full bg-white transition-all duration-50"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="p-4">
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                        📚 Lecture Starting NOW!
                      </h3>
                      <p className="text-white/90 font-medium mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {task.title}
                      </p>
                      {task.location && (
                        <p className="text-sm text-white/80">
                          📍 {task.location}
                        </p>
                      )}
                    </div>
                    
                    {/* Close button */}
                    <button
                      onClick={onClose}
                      className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action text */}
              <div className="mt-3 text-center">
                <p className="text-sm font-semibold text-white/90 animate-pulse">
                  🔔 Time to head to class! 🔔
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}