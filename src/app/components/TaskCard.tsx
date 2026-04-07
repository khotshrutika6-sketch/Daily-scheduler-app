import { Check } from 'lucide-react';
import { Task, getCategoryIcon } from '../data/scheduleData';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { playSuccessSound, playSwipeSound } from '../utils/sounds';

interface TaskCardProps {
  task: Task;
  status: 'upcoming' | 'ongoing' | 'completed' | 'passed';
  onToggleComplete: (taskId: string) => void;
  showCheckbox?: boolean;
}

export function TaskCard({ task, status, onToggleComplete, showCheckbox = true }: TaskCardProps) {
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-150, 0, 150], [0.5, 1, 0.5]);
  const scale = useTransform(x, [-150, 0, 150], [0.9, 1, 0.9]);
  
  const handleDragEnd = (event: any, info: PanInfo) => {
    // Swipe right to complete
    if (info.offset.x > 100 && !task.completed) {
      playSuccessSound();
      onToggleComplete(task.id);
      x.set(0);
    }
    // Swipe left to uncomplete  
    else if (info.offset.x < -100 && task.completed) {
      playSwipeSound();
      onToggleComplete(task.id);
      x.set(0);
    }
    // Reset if swipe wasn't far enough
    else {
      x.set(0);
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'ongoing':
        return 'border-purple-500 dark:border-purple-400 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30';
      case 'completed':
        return 'border-green-500 dark:border-green-400 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30';
      case 'passed':
        return 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/30 opacity-60';
      default:
        return 'border-purple-200 dark:border-purple-700 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm';
    }
  };

  const handleCheckboxClick = () => {
    if (!task.completed) {
      playSuccessSound();
    }
    onToggleComplete(task.id);
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      style={{ x, opacity, scale }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border-2 p-4 transition-all cursor-grab active:cursor-grabbing ${getStatusColor()} ${
        status === 'ongoing' ? 'shadow-lg' : 'shadow-md'
      }`}
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* Swipe indicators */}
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-2xl">👉</span>
      </div>
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-2xl">👈</span>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <span className="text-2xl" aria-label={task.category}>
            {getCategoryIcon(task.category)}
          </span>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3
                className={`font-medium ${
                  task.completed ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'
                }`}
              >
                {task.title}
              </h3>
              {status === 'ongoing' && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              {task.time} {task.location && `• ${task.location}`}
            </p>
            <div className="flex gap-2 mt-2">
              {task.hasNotification && (
                <span className="text-xs bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                  🔔 Notification
                </span>
              )}
              {task.hasAlarm && (
                <span className="text-xs bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 px-2 py-1 rounded-full">
                  ⏰ Alarm
                </span>
              )}
            </div>
          </div>
        </div>

        {showCheckbox && (
          <button
            onClick={handleCheckboxClick}
            className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
              task.completed
                ? 'bg-green-500 border-green-500 shadow-lg'
                : 'border-purple-300 dark:border-purple-600 hover:border-green-500 dark:hover:border-green-400'
            }`}
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed && <Check className="w-5 h-5 text-white" />}
          </button>
        )}
      </div>

      {status === 'completed' && task.completed && (
        <div className="mt-2 text-sm text-green-600 dark:text-green-400 font-medium">✅ Completed!</div>
      )}
    </motion.div>
  );
}