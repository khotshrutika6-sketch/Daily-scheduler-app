import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface RewardsContextType {
  points: number;
  level: number;
  addPoints: (amount: number) => void;
  badges: string[];
  addBadge: (badge: string) => void;
}

const RewardsContext = createContext<RewardsContextType | undefined>(undefined);

export function RewardsProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('daysync_points');
    return saved ? parseInt(saved) : 0;
  });

  const [badges, setBadges] = useState<string[]>(() => {
    const saved = localStorage.getItem('daysync_badges');
    return saved ? JSON.parse(saved) : [];
  });

  const level = Math.floor(points / 100) + 1;

  useEffect(() => {
    localStorage.setItem('daysync_points', points.toString());
  }, [points]);

  useEffect(() => {
    localStorage.setItem('daysync_badges', JSON.stringify(badges));
  }, [badges]);

  const addPoints = (amount: number) => {
    setPoints((prev) => prev + amount);
  };

  const addBadge = (badge: string) => {
    if (!badges.includes(badge)) {
      setBadges((prev) => [...prev, badge]);
    }
  };

  return (
    <RewardsContext.Provider value={{ points, level, addPoints, badges, addBadge }}>
      {children}
    </RewardsContext.Provider>
  );
}

export function useRewards() {
  const context = useContext(RewardsContext);
  if (!context) {
    throw new Error('useRewards must be used within RewardsProvider');
  }
  return context;
}
