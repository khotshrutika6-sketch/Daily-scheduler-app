import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell } from 'lucide-react';

interface NotificationToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
  duration?: number;
}

export function NotificationToast({
  message,
  show,
  onClose,
  duration = 3000,
}: NotificationToastProps) {
  useEffect(() => {
    if (show && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4"
        >
          <div className="bg-white rounded-lg shadow-xl border border-blue-200 p-4 flex items-start gap-3">
            <div className="flex-shrink-0">
              <Bell className="w-5 h-5 text-blue-600" />
            </div>
            <p className="flex-1 text-sm text-gray-900">{message}</p>
            <button
              onClick={onClose}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
