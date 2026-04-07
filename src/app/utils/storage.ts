import { Task } from '../data/scheduleData';

const STORAGE_KEYS = {
  TASKS: 'daysync_tasks',
  HYDRATION: 'daysync_hydration',
  SETTINGS: 'daysync_settings',
  USER: 'daysync_user',
};

export const storage = {
  getTasks: (): Task[] => {
    const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);
    return tasks ? JSON.parse(tasks) : [];
  },

  saveTasks: (tasks: Task[]) => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  },

  getHydration: (): number[] => {
    const hydration = localStorage.getItem(STORAGE_KEYS.HYDRATION);
    return hydration ? JSON.parse(hydration) : [];
  },

  saveHydration: (timestamps: number[]) => {
    localStorage.setItem(STORAGE_KEYS.HYDRATION, JSON.stringify(timestamps));
  },

  getSettings: () => {
    const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settings
      ? JSON.parse(settings)
      : {
          notificationsEnabled: true,
          alarmsEnabled: true,
          hydrationReminders: true,
          soundEnabled: true,
        };
  },

  saveSettings: (settings: any) => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  getUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user
      ? JSON.parse(user)
      : {
          name: 'Student',
          college: 'My College',
        };
  },

  saveUser: (user: any) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  clearUser: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem('daysync_user_name');
  },

  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  },
};