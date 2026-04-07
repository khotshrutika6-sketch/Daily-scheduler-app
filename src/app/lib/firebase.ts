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
  apiKey: "AIzaSyDRxTp13SQYcgvxvGR0bbNzsUcvSiMHKk0",
  authDomain: "scedule-2000d.firebaseapp.com",
  projectId: "scedule-2000d",
  storageBucket: "scedule-2000d.firebasestorage.app",
  messagingSenderId: "269861003965",
  appId: "1:269861003965:web:b8552da7dc20fc90e44dd4",
  measurementId: "G-YCF3T9Y20F"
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