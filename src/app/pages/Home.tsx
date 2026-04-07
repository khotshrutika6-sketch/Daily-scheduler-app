import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router';
import { Clock, ChevronRight, Zap, Flame } from 'lucide-react';
import { Task } from '../data/scheduleData';
import { TaskCard } from '../components/TaskCard';
import { ProgressBar } from '../components/ProgressBar';
import { HydrationTracker } from '../components/HydrationTracker';
import { QuickStats } from '../components/QuickStats';
import { MotivationCard } from '../components/MotivationCard';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { Mascot } from '../components/Mascot';
import { storage } from '../utils/storage';
import { sendNotification } from '../utils/notifications';
import { getRandomGreeting } from '../utils/genZMessages';
import { motion } from 'motion/react';

interface OutletContext {
  tasks: Task[];
  onToggleComplete: (taskId: string) => void;
}

export function Home() {
  const { tasks, onToggleComplete } = useOutletContext<OutletContext>();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [nextTask, setNextTask] = useState<Task | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const now = currentTime.getHours() * 60 + currentTime.getMinutes();

    let current: Task | null = null;
    let next: Task | null = null;

    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];
      const [startHour, startMin] = task.startTime.split(':').map(Number);
      const [endHour, endMin] = task.endTime.split(':').map(Number);
      const taskStart = startHour * 60 + startMin;
      const taskEnd = endHour * 60 + endMin;

      if (now >= taskStart && now < taskEnd) {
        current = task;
        next = tasks[i + 1] || null;
        break;
      } else if (now < taskStart) {
        next = task;
        break;
      }
    }

    setCurrentTask(current);
    setNextTask(next);
  }, [currentTime, tasks]);

  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const lectureCount = tasks.filter((t) => t.category === 'lecture').length;

  // Determine mascot mood based on progress
  const getMascotMood = () => {
    if (progress === 100) return 'celebrate';
    if (progress > 70) return 'excited';
    if (progress > 40) return 'happy';
    return 'thinking';
  };

  const getTimeOfDay = (): 'morning' | 'afternoon' | 'evening' => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  };

  const handleDrink = () => {
    const hydration = storage.getHydration();
    hydration.push(Date.now());
    storage.saveHydration(hydration);
    sendNotification('Hydration Tracker', 'Great! Keep staying hydrated 💧');
  };

  const getTimeUntilNext = () => {
    if (!nextTask) return '';
    const now = currentTime.getHours() * 60 + currentTime.getMinutes();
    const [hour, min] = nextTask.startTime.split(':').map(Number);
    const nextTime = hour * 60 + min;
    const diff = nextTime - now;

    if (diff < 0) return '';
    if (diff < 60) return `Starts in ${diff} minutes`;
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return `Starts in ${hours}h ${mins}m`;
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-[#0a0118] dark:via-[#1a0b2e] dark:to-[#0a0118] pb-20 transition-colors duration-500 overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Mascot */}
      <Mascot mood={getMascotMood()} />

      <div className="relative z-10 max-w-4xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>{getRandomGreeting(getTimeOfDay())} 👋</h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Today, you have {lectureCount} lectures ✨</p>
            </div>
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl px-4 py-3 shadow-md border border-purple-100 dark:border-purple-700">
              <Clock className="w-5 h-5 text-purple-500" />
              <span className="font-medium" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {currentTime.toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mb-6">
          <QuickStats completed={completedTasks} total={totalTasks} streak={0} />
        </div>

        {/* Daily Progress */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl p-4 shadow-md mb-6 border border-purple-100 dark:border-purple-700">
          <ProgressBar
            current={completedTasks}
            total={totalTasks}
            label="Daily Progress"
          />
        </div>

        {/* Current Activity */}
        {currentTask ? (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Quicksand, sans-serif' }}>Current Activity 🔥</h2>
            </div>
            <TaskCard
              task={currentTask}
              status="ongoing"
              onToggleComplete={onToggleComplete}
            />
          </div>
        ) : (
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 border-2 border-blue-200 dark:border-blue-700 rounded-2xl p-6 mb-6 text-center backdrop-blur-sm">
            <p className="text-blue-800 dark:text-blue-300 font-medium text-lg" style={{ fontFamily: 'Quicksand, sans-serif' }}>No current activity ✨</p>
            <p className="text-blue-600 dark:text-blue-400 text-sm mt-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Enjoy your free time! 💖</p>
          </div>
        )}

        {/* Next Activity */}
        {nextTask && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              Up Next <ChevronRight className="w-5 h-5" />
            </h2>
            <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 dark:from-pink-900/30 dark:via-purple-900/30 dark:to-blue-900/30 border-2 border-purple-200 dark:border-purple-700 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>{nextTask.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {nextTask.time} {nextTask.location && `• ${nextTask.location}`}
                  </p>
                  <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mt-2">
                    {getTimeUntilNext()}
                  </p>
                </div>
                <span className="text-3xl">{nextTask.category === 'lecture' ? '📚' : nextTask.category === 'break' ? '🍔' : nextTask.category === 'travel' ? '🚌' : nextTask.category === 'study' ? '💻' : nextTask.category === 'meal' ? '☕' : '🏠'}</span>
              </div>
            </div>
          </div>
        )}

        {/* Hydration Tracker */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3" style={{ fontFamily: 'Quicksand, sans-serif' }}>Stay Hydrated 💧</h2>
          <HydrationTracker onDrink={handleDrink} />
        </div>

        {/* Motivation Card */}
        <div className="mb-6">
          <MotivationCard />
        </div>
      </div>
    </div>
  );
}