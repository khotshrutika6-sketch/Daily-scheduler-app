import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router';
import { Calendar } from 'lucide-react';
import { Task } from '../data/scheduleData';
import { TaskCard } from '../components/TaskCard';

interface OutletContext {
  tasks: Task[];
  onToggleComplete: (taskId: string) => void;
}

export function Schedule() {
  const { tasks, onToggleComplete } = useOutletContext<OutletContext>();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const getTaskStatus = (task: Task): 'upcoming' | 'ongoing' | 'completed' | 'passed' => {
    if (task.completed) return 'completed';

    const now = currentTime.getHours() * 60 + currentTime.getMinutes();
    const [startHour, startMin] = task.startTime.split(':').map(Number);
    const [endHour, endMin] = task.endTime.split(':').map(Number);
    const taskStart = startHour * 60 + startMin;
    const taskEnd = endHour * 60 + endMin;

    if (now >= taskStart && now < taskEnd) return 'ongoing';
    if (now >= taskEnd) return 'passed';
    return 'upcoming';
  };

  const today = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-6 h-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Today's Schedule</h1>
          </div>
          <p className="text-gray-600">{today}</p>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          {tasks.map((task, index) => {
            const status = getTaskStatus(task);

            return (
              <div key={task.id} className="relative">
                {/* Timeline line */}
                {index < tasks.length - 1 && (
                  <div className="absolute left-[19px] top-16 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-transparent -z-10" />
                )}

                {/* Time indicator dot */}
                <div className="absolute left-3 top-6 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow" />

                {/* Task Card */}
                <div className="pl-10">
                  <TaskCard
                    task={task}
                    status={status}
                    onToggleComplete={onToggleComplete}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-white rounded-lg p-6 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-4">Day Summary</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-xl font-bold text-blue-600">
                {tasks.filter((t) => t.category === 'lecture').length}
              </p>
              <p className="text-xs text-gray-600">Lectures</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-green-600">
                {tasks.filter((t) => t.category === 'study').length}
              </p>
              <p className="text-xs text-gray-600">Study Time</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-orange-600">
                {tasks.filter((t) => t.category === 'break' || t.category === 'meal').length}
              </p>
              <p className="text-xs text-gray-600">Breaks</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-purple-600">
                {tasks.filter((t) => t.completed).length}/{tasks.length}
              </p>
              <p className="text-xs text-gray-600">Completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}