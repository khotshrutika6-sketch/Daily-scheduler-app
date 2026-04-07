import { motion } from 'motion/react';
import { AlertCircle, ExternalLink, Copy, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export function FirebaseSetup() {
  const [copied, setCopied] = useState(false);

  const exampleConfig = `const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456:web:abc123..."
};`;

  const copyToClipboard = async () => {
    try {
      // Try modern clipboard API first
      await navigator.clipboard.writeText(exampleConfig);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for when clipboard API is blocked
      try {
        // Create temporary textarea
        const textarea = document.createElement('textarea');
        textarea.value = exampleConfig;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackErr) {
        // If both methods fail, just show a message
        console.log('Copy not supported, please select and copy manually');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-red-100 to-pink-100 dark:from-gray-900 dark:via-red-900 dark:to-orange-900 flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-3xl w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-red-200 dark:border-red-800"
      >
        {/* Alert Icon */}
        <div className="flex items-center justify-center mb-6">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg"
          >
            <AlertCircle className="w-12 h-12 text-white" />
          </motion.div>
        </div>

        {/* Title */}
        <h1 
          className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4"
          style={{ fontFamily: 'Quicksand, sans-serif' }}
        >
          🔥 Firebase Setup Required
        </h1>

        <p 
          className="text-center text-gray-600 dark:text-gray-300 mb-8"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Your app needs Firebase credentials to enable authentication.
        </p>

        {/* Info Note */}
        <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4">
          <p className="text-sm text-blue-800 dark:text-blue-200 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
            ℹ️ <strong>Note:</strong> The console message you see is normal - it just means Firebase needs to be set up.
            Follow the steps below to get started!
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-6 mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white text-sm">1</span>
              Create Firebase Project
            </h3>
            <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <li>• Go to <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
                Firebase Console <ExternalLink className="w-3 h-3" />
              </a></li>
              <li>• Click <strong>"Add Project"</strong></li>
              <li>• Name it <strong>"DaySync"</strong> (or your choice)</li>
              <li>• Follow the setup wizard</li>
            </ol>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500 text-white text-sm">2</span>
              Add Web App
            </h3>
            <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <li>• In your Firebase project, click the <strong>Web icon {"</>"}</strong></li>
              <li>• Register app name: <strong>"DaySync Web"</strong></li>
              <li>• Don't set up Firebase Hosting (skip)</li>
              <li>• Copy the <strong>firebaseConfig</strong> object</li>
            </ol>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-orange-50 dark:from-pink-900/20 dark:to-orange-900/20 rounded-2xl p-6 border border-pink-200 dark:border-pink-800">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-pink-500 text-white text-sm">3</span>
              Enable Authentication
            </h3>
            <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <li>• Go to <strong>Authentication → Sign-in method</strong></li>
              <li>• Enable <strong>Google</strong> provider</li>
              <li>• Enable <strong>Email/Password</strong> provider</li>
              <li>• Toggle ON <strong>"Email link (passwordless sign-in)"</strong></li>
            </ol>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl p-6 border border-orange-200 dark:border-orange-800">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white text-sm">4</span>
              Update Configuration
            </h3>
            <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <li>• Open file: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">/src/app/lib/firebase.ts</code></li>
              <li>• Replace the placeholder config with YOUR config</li>
              <li>• Save the file</li>
              <li>• Refresh this page</li>
            </ol>

            {/* Code Example */}
            <div className="bg-gray-900 rounded-lg p-4 relative">
              <button
                onClick={copyToClipboard}
                className="absolute top-2 right-2 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-white"
                title={copied ? "Copied!" : "Copy example"}
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
              {copied && (
                <span className="absolute top-2 right-14 text-xs text-green-400 bg-gray-800 px-2 py-1 rounded-lg">
                  Copied!
                </span>
              )}
              <pre className="text-xs text-gray-100 overflow-x-auto pr-12" style={{ fontFamily: 'monospace' }}>
                {exampleConfig}
              </pre>
            </div>
          </div>
        </div>

        {/* Help Links */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <p className="text-sm text-center text-gray-600 dark:text-gray-400 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Need more help?
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://firebase.google.com/docs/web/setup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <ExternalLink className="w-4 h-4" />
              Firebase Docs
            </a>
            <a
              href="https://console.firebase.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors text-sm"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <ExternalLink className="w-4 h-4" />
              Firebase Console
            </a>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-4">
          <p className="text-xs text-yellow-800 dark:text-yellow-200 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
            💡 <strong>Pro Tip:</strong> Firebase's free tier includes 50,000 monthly active users - perfect for getting started!
          </p>
        </div>
      </motion.div>
    </div>
  );
}