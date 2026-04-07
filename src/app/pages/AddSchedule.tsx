import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router';
import { Plus, Save } from 'lucide-react';
import { Task } from '../data/scheduleData';

interface OutletContext {
  onAddTask: (task: Omit<Task, 'id'>) => void;
}

export function AddSchedule() {
  const { onAddTask } = useOutletContext<OutletContext>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    startTime: '',
    endTime: '',
    category: 'personal' as Task['category'],
    location: '',
    hasNotification: true,
    hasAlarm: false,
    notifyMinutesBefore: 5,
    isRecurring: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.startTime || !formData.endTime) {
      alert('Please fill in all required fields');
      return;
    }

    // Convert 24-hour time to 12-hour format for display
    const formatTime = (time: string) => {
      const [hours, minutes] = time.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes} ${ampm}`;
    };

    const newTask: Omit<Task, 'id'> = {
      time: formatTime(formData.startTime),
      startTime: formData.startTime,
      endTime: formData.endTime,
      title: formData.title,
      category: formData.category,
      location: formData.location || undefined,
      hasNotification: formData.hasNotification,
      hasAlarm: formData.hasAlarm,
      notifyMinutesBefore: formData.notifyMinutesBefore,
      completed: false,
      isRecurring: formData.isRecurring,
    };

    onAddTask(newTask);
    navigate('/home/schedule');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 pb-20">
      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Plus className="w-6 h-6 text-green-600" />
            <h1 className="text-2xl font-bold text-gray-900">Add New Schedule</h1>
          </div>
          <p className="text-gray-600">Create a new activity or task</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          {/* Activity Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Activity Name *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Morning Exercise"
              required
            />
          </div>

          {/* Time Pickers */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Time *
              </label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Time *
              </label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value as Task['category'] })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="lecture">📚 Lecture</option>
              <option value="break">🍔 Break</option>
              <option value="travel">🚌 Travel</option>
              <option value="study">💻 Study</option>
              <option value="meal">☕ Meal</option>
              <option value="personal">🏠 Personal</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location (Optional)
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Classroom A"
            />
          </div>

          {/* Notification Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  🔔 Enable Notification
                </label>
                <p className="text-xs text-gray-500">Get notified before this activity</p>
              </div>
              <input
                type="checkbox"
                checked={formData.hasNotification}
                onChange={(e) =>
                  setFormData({ ...formData, hasNotification: e.target.checked })
                }
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">⏰ Enable Alarm</label>
                <p className="text-xs text-gray-500">Play sound alert</p>
              </div>
              <input
                type="checkbox"
                checked={formData.hasAlarm}
                onChange={(e) => setFormData({ ...formData, hasAlarm: e.target.checked })}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Reminder Time */}
          {formData.hasNotification && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Remind me before
              </label>
              <select
                value={formData.notifyMinutesBefore}
                onChange={(e) =>
                  setFormData({ ...formData, notifyMinutesBefore: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={0}>At the time</option>
                <option value={5}>5 minutes before</option>
                <option value={10}>10 minutes before</option>
                <option value={15}>15 minutes before</option>
                <option value={30}>30 minutes before</option>
              </select>
            </div>
          )}

          {/* Recurring */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">🔁 Repeat Daily</label>
              <p className="text-xs text-gray-500">Add to everyday schedule</p>
            </div>
            <input
              type="checkbox"
              checked={formData.isRecurring}
              onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-5 h-5" />
            Save Schedule
          </button>
        </form>
      </div>
    </div>
  );
}