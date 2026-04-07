/// <reference types="vite/client" />
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
// 🔴 IMPORTANT: Replace these with your actual Firebase project credentials
// Get them from: https://console.firebase.google.com/
// 1. Go to Project Settings (gear icon)
// 2. Scroll to "Your apps" section
// 3. Click on the web app (</>)
// 4. Copy the firebaseConfig object

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Check if Firebase is configured
const isConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY" && 
                     !firebaseConfig.apiKey.startsWith("YOUR_");

if (!isConfigured && typeof window !== 'undefined') {
  console.log(
    '%c📋 Firebase Setup Needed',
    'background: #4A90E2; color: white; font-size: 14px; padding: 8px 12px; border-radius: 4px; font-weight: bold;'
  );
  console.log(
    '%cThe app will show a setup guide automatically.\n' +
    'Follow the on-screen instructions to configure Firebase.',
    'color: #666; font-size: 12px; margin-top: 4px;'
  );
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export default app;
export { isConfigured };