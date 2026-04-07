import { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { Task, defaultSchedule } from './data/scheduleData';
import { storage } from './utils/storage';
import { sendNotification, playAlarmSound, requestNotificationPermission } from './utils/notifications';
import { playSuccessSound, playLevelUpSound } from './utils/sounds';
import { fireConfetti, fireworksConfetti } from './utils/confetti';
import { Navigation } from './components/Navigation';
import { WelcomeModal } from './components/WelcomeModal';
import { NotificationToast } from './components/NotificationToast';
import { CelebrationModal } from './components/CelebrationModal';
import { CongratsToast } from './components/CongratsToast';
import { LectureAlert } from './components/LectureAlert';
import { useRewards } from './contexts/RewardsContext';
import { useAuth } from './contexts/AuthContext';

export default function Root() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showWelcome, setShowWelcome] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);
  const [congratsMessage, setCongratsMessage] = useState('');
  const [showLectureAlert, setShowLectureAlert] = useState(false);
  const [currentLecture, setCurrentLecture] = useState<Task | null>(null);
  const { addPoints } = useRewards();

  // Check if user is authenticated
  useEffect(() => {
    if (!loading && !user) {
      // Redirect to login if not authenticated
      navigate('/', { replace: true });
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    // Initialize tasks from storage or use default
    const storedTasks = storage.getTasks();
    if (storedTasks.length === 0) {
      setTasks(defaultSchedule);
      storage.saveTasks(defaultSchedule);
      // Show welcome modal for first-time users
      const hasSeenWelcome = localStorage.getItem('daysync_welcome_seen');
      if (!hasSeenWelcome) {
        setShowWelcome(true);
      }
    } else {
      setTasks(storedTasks);
    }

    // Request notification permission on first load
    requestNotificationPermission();
  }, []);

  // Save tasks whenever they change
  useEffect(() => {
    if (tasks.length > 0) {
      storage.saveTasks(tasks);
    }
  }, [tasks]);

  // Notification and alarm system
  useEffect(() => {
    const checkNotifications = () => {
      const settings = storage.getSettings();
      if (!settings.notificationsEnabled) return;

      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      tasks.forEach((task) => {
        if (task.completed) return;

        const [hour, min] = task.startTime.split(':').map(Number);
        const taskMinutes = hour * 60 + min;
        const diff = taskMinutes - currentMinutes;

        // Notify at the specified minutes before
        if (diff === task.notifyMinutesBefore && task.hasNotification) {
          const message =
            task.notifyMinutesBefore === 0
              ? `It's time for ${task.title}!`
              : `${task.title} starts in ${task.notifyMinutesBefore} minutes`;

          sendNotification('DaySync Reminder', message);

          if (task.hasAlarm && settings.alarmsEnabled && settings.soundEnabled) {
            playAlarmSound();
          }
        }

        // Alert for STARTING tasks - SPECIAL ATTENTION FOR LECTURES
        if (diff === 0) {
          const isLecture = task.category === 'lecture';
          const title = isLecture ? '📚 Lecture Starting NOW!' : 'DaySync';
          const message = isLecture 
            ? `${task.title} is starting RIGHT NOW! 🔔` 
            : `${task.title} is starting now!`;
          
          sendNotification(title, message);
          
          if (task.hasAlarm && settings.alarmsEnabled && settings.soundEnabled) {
            playAlarmSound();
            // Play extra alarm for lectures to make it more noticeable
            if (isLecture) {
              setTimeout(() => playAlarmSound(), 700);
              // Show visual alert for lectures
              setCurrentLecture(task);
              setShowLectureAlert(true);
            }
          }
        }
      });

      // Hydration reminders every 30 minutes
      if (settings.hydrationReminders) {
        const minutes = now.getMinutes();
        if ((minutes === 0 || minutes === 30) && now.getSeconds() === 0) {
          sendNotification('Hydration Reminder', 'Time to drink water! 💧 Stay hydrated!');
        }
      }
    };

    // Check every second for precise timing
    const interval = setInterval(checkNotifications, 1000);

    return () => clearInterval(interval);
  }, [tasks]);

  const handleToggleComplete = (taskId: string) => {
    setTasks((prevTasks) => {
      const updatedTasks = prevTasks.map((task) => {
        if (task.id === taskId) {
          const newCompleted = !task.completed;
          if (newCompleted) {
            showNotificationToast(`✅ ${task.title} completed!`);
            // Show congrats toast and add points
            setCongratsMessage(task.title);
            setShowCongrats(true);
            addPoints(10);
            // Fire confetti! 🎉
            fireConfetti();
          }
          return { ...task, completed: newCompleted };
        }
        return task;
      });
      
      // Check if all tasks are completed
      const allCompleted = updatedTasks.every((task) => task.completed);
      if (allCompleted && updatedTasks.length > 0) {
        const hasSeenCelebration = localStorage.getItem('daysync_celebration_today');
        const today = new Date().toDateString();
        
        if (hasSeenCelebration !== today) {
          setTimeout(() => {
            setShowCelebration(true);
            // Fireworks for completing everything! 🎆
            fireworksConfetti();
            localStorage.setItem('daysync_celebration_today', today);
          }, 500);
        }
      }
      
      return updatedTasks;
    });
  };

  const handleAddTask = (newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
    };

    // Insert task in chronological order
    const updatedTasks = [...tasks, task].sort((a, b) => {
      const aTime = a.startTime;
      const bTime = b.startTime;
      return aTime.localeCompare(bTime);
    });

    setTasks(updatedTasks);
    showNotificationToast(`✅ ${task.title} added to your schedule!`);
  };

  const handleResetSchedule = () => {
    const resetTasks = tasks.map((task) => ({ ...task, completed: false }));
    setTasks(resetTasks);
    // Also clear hydration data
    storage.saveHydration([]);
    showNotificationToast('🔄 Schedule reset successfully!');
  };

  const handleWelcomeClose = () => {
    setShowWelcome(false);
    localStorage.setItem('daysync_welcome_seen', 'true');
  };

  const showNotificationToast = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
  };

  return (
    <div>
      <Outlet context={{ tasks, onToggleComplete: handleToggleComplete, onAddTask: handleAddTask, onResetSchedule: handleResetSchedule }} />
      <Navigation />
      {showWelcome && <WelcomeModal onClose={handleWelcomeClose} />}
      <NotificationToast
        message={toastMessage}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
      {showCelebration && <CelebrationModal onClose={() => setShowCelebration(false)} />}
      <CongratsToast
        show={showCongrats}
        message={congratsMessage}
        points={10}
        onClose={() => setShowCongrats(false)}
      />
      <LectureAlert
        show={showLectureAlert}
        task={currentLecture}
        onClose={() => setShowLectureAlert(false)}
      />
    </div>
  );
}