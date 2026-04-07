import { Droplet } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HydrationTrackerProps {
  onDrink: () => void;
}

export function HydrationTracker({ onDrink }: HydrationTrackerProps) {
  const [drinkCount, setDrinkCount] = useState(0);
  const dailyGoal = 8; // 8 glasses per day

  useEffect(() => {
    const stored = localStorage.getItem('daysync_hydration');
    if (stored) {
      const timestamps: number[] = JSON.parse(stored);
      const today = new Date().setHours(0, 0, 0, 0);
      const todayDrinks = timestamps.filter((t) => {
        const drinkDate = new Date(t).setHours(0, 0, 0, 0);
        return drinkDate === today;
      });
      setDrinkCount(todayDrinks.length);
    }
  }, []);

  const handleDrink = () => {
    setDrinkCount((prev) => prev + 1);
    onDrink();
  };

  const percentage = Math.min((drinkCount / dailyGoal) * 100, 100);

  return (
    <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 border border-cyan-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Droplet className="w-5 h-5 text-cyan-600" />
          <h3 className="font-medium text-gray-900">Hydration Tracker</h3>
        </div>
        <span className="text-sm font-medium text-cyan-700">
          {drinkCount}/{dailyGoal} glasses
        </span>
      </div>

      <div className="w-full bg-cyan-100 rounded-full h-2 mb-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {Array.from({ length: dailyGoal }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i < drinkCount ? 'bg-cyan-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <button
          onClick={handleDrink}
          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          💧 I Drank
        </button>
      </div>

      {drinkCount >= dailyGoal && (
        <div className="mt-3 text-sm text-green-600 font-medium">
          🎉 Great job! You've reached your hydration goal!
        </div>
      )}
    </div>
  );
}
