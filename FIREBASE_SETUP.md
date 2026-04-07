# 🔥 DaySync - Firebase Authentication Setup Guide

## ✅ **WHAT'S IMPLEMENTED**

### **Authentication Methods:**
1. ✅ **Google OAuth Sign-In** - One-click login with Google account
2. ✅ **Email Link Authentication** - Passwordless login via email magic link
3. ✅ **Protected Routes** - App pages require authentication
4. ✅ **Onboarding Flow** - Interactive tutorial for new users
5. ✅ **Session Management** - Persistent login with Firebase Auth

---

## 🚀 **COMPLETE USER FLOW**

```
NEW USER:
┌─────────────────────────────────────────────────┐
│ 1. Visit / (Login Page)                        │
│    ├─ Click "Continue with Google"             │
│    │   └─> Google popup → Auto login → Splash  │
│    │                                            │
│    └─ Enter Email → Click "Send OTP"           │
│        └─> Email sent → /verify-otp page       │
│            └─> Open email → Click link         │
│                └─> Auto login → Splash         │
│                                                 │
│ 2. Splash Screen (2.5s animation)              │
│                                                 │
│ 3. Onboarding Modal (4 slides)                 │
│    - Features overview                         │
│    - Gamification system                       │
│    - Gen-Z aesthetics                          │
│    - Smart features                            │
│                                                 │
│ 4. Click "Get Started!" → /home (Dashboard)    │
└─────────────────────────────────────────────────┘

RETURNING USER:
┌─────────────────────────────────────────────────┐
│ 1. Visit any page                              │
│    └─> Auto-detect session → Skip onboarding  │
│        └─> Redirect to /home                   │
└─────────────────────────────────────────────────┘

LOGOUT:
┌─────────────────────────────────────────────────┐
│ 1. Settings → Click "Logout" button            │
│ 2. Confirm logout                              │
│ 3. Session cleared → Redirect to /             │
└─────────────────────────────────────────────────┘
```

---

## 🔧 **FIREBASE PROJECT SETUP**

### **Step 1: Create Firebase Project**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add Project"** or **"Create a project"**
3. Enter project name: `DaySync` (or your preferred name)
4. Enable Google Analytics (optional)
5. Click **"Create Project"**

---

### **Step 2: Register Your Web App**

1. In Firebase Console, click the **Web icon** (</>) to add a web app
2. Enter app nickname: `DaySync Web App`
3. Check **"Also set up Firebase Hosting"** (optional)
4. Click **"Register app"**
5. Copy the Firebase configuration object

---

### **Step 3: Update Firebase Config**

Open `/src/app/lib/firebase.ts` and replace the config with your values:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

**Where to find these values:**
- Go to Firebase Console
- Click ⚙️ **Settings** → **Project Settings**
- Scroll to **"Your apps"** section
- Click the **Web app** you created
- Copy the config object

---

### **Step 4: Enable Authentication Methods**

#### **A) Enable Google Sign-In:**

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click **"Google"** provider
3. Toggle **"Enable"**
4. Enter **Project support email** (your email)
5. Click **"Save"**

**That's it for Google OAuth!** Firebase handles the rest automatically.

---

#### **B) Enable Email Link (Passwordless) Sign-In:**

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click **"Email/Password"** provider
3. Toggle **"Enable"**
4. Toggle **"Email link (passwordless sign-in)"** ON
5. Click **"Save"**

---

### **Step 5: Configure Authorized Domains**

1. In **Authentication** → **Settings** → **Authorized domains**
2. Add your domains:
   - `localhost` (already added by default)
   - Your production domain (e.g., `daysync.app`)
3. Click **"Add domain"**

---

### **Step 6: Customize Email Templates (Optional)**

1. Go to **Authentication** → **Templates**
2. Click **"Email address verification"** or **"Email link sign-in"**
3. Customize the email template with your branding:

```
Subject: Sign in to DaySync ✨

Hello,

Click the link below to sign in to your DaySync account:

%LINK%

This link will expire in 60 minutes.

If you didn't request this email, you can safely ignore it.

Stay productive! 🚀
DaySync Team
```

4. Click **"Save"**

---

## 📁 **FILES CREATED/MODIFIED**

### **New Files:**
```
/src/app/lib/firebase.ts              - Firebase configuration & initialization
/src/app/contexts/AuthContext.tsx      - Auth state management with Firebase
/src/app/pages/AuthLogin.tsx           - Login page (Google + Email)
/src/app/pages/VerifyOTP.tsx           - Email link verification instructions
/src/app/pages/AuthCallback.tsx        - Auth redirect handler
/FIREBASE_SETUP.md                     - This documentation
```

### **Updated Files:**
```
/src/app/App.tsx                       - Added AuthProvider
/src/app/routes.ts                     - Added auth routes
/src/app/Root.tsx                      - Auth protection
/src/app/pages/Splash.tsx              - Onboarding integration
/src/app/pages/Settings.tsx            - Firebase logout
/package.json                          - Added firebase dependency
```

---

## 🔐 **HOW AUTHENTICATION WORKS**

### **Google OAuth Flow:**
```
User clicks "Continue with Google"
     ↓
Firebase opens Google sign-in popup
     ↓
User selects Google account
     ↓
Google authenticates & returns token
     ↓
Firebase creates user session
     ↓
onAuthStateChanged() fires
     ↓
User object populated
     ↓
Redirect to /splash → /home
```

### **Email Link Flow:**
```
User enters email & clicks "Send OTP"
     ↓
Firebase sends email with magic link
     ↓
User opens email & clicks link
     ↓
Link redirects to /verify-otp?apiKey=...&oobCode=...
     ↓
verifyEmailLink() validates the link
     ↓
Firebase creates user session
     ↓
onAuthStateChanged() fires
     ↓
User object populated
     ↓
Redirect to /splash → /home
```

---

## 🎯 **AUTH CONTEXT API**

The `useAuth()` hook provides:

```typescript
{
  user: User | null;                    // Current authenticated user
  loading: boolean;                     // Loading state
  signInWithGoogle: () => Promise<void>; // Google OAuth
  signInWithEmailOTP: (email) => Promise; // Send magic link
  verifyEmailLink: (email) => Promise;   // Verify magic link
  signOut: () => Promise<void>;         // Logout
  isNewUser: boolean;                   // First-time user flag
  markOnboardingComplete: () => void;   // Mark onboarding done
}
```

---

## 🎨 **UI FEATURES**

### **Login Page (`/`):**
- ✅ Animated gradient background with floating blobs
- ✅ Glassmorphism card design
- ✅ Theme toggle (light/dark mode)
- ✅ Google sign-in button with brand colors
- ✅ Email input with magic link sending
- ✅ Loading states & toast notifications
- ✅ Mobile responsive

### **Verify OTP Page (`/verify-otp`):**
- ✅ Email input field
- ✅ Clear instructions on how to complete login
- ✅ Resend email button
- ✅ Helpful troubleshooting tips
- ✅ Automatic verification when clicking email link
- ✅ Beautiful animations

### **Onboarding Modal:**
- ✅ 4-slide interactive carousel
- ✅ Feature highlights with icons
- ✅ Page indicators (dots)
- ✅ Skip button (X)
- ✅ Next/Back navigation
- ✅ Only shown once per user
- ✅ Smooth animations

---

## 🔒 **SECURITY FEATURES**

- ✅ **OAuth 2.0** - Industry-standard Google authentication
- ✅ **Magic Links** - Passwordless authentication (more secure than passwords)
- ✅ **Session Tokens** - Firebase manages JWT tokens automatically
- ✅ **Auto Refresh** - Tokens refresh automatically when expired
- ✅ **Secure Logout** - Clears all authentication state
- ✅ **Protected Routes** - Automatic redirect if not authenticated
- ✅ **XSS Protection** - Firebase SDK handles security best practices

---

## 📧 **EMAIL CONFIGURATION**

### **Default Email Sender:**
Firebase uses `noreply@your-project.firebaseapp.com` by default.

### **Custom Email Domain (Optional):**

To use your own domain (e.g., `noreply@daysync.app`):

1. Upgrade to **Blaze Plan** (pay-as-you-go)
2. Go to **Authentication** → **Templates** → **SMTP Settings**
3. Configure your SMTP server (Gmail, SendGrid, etc.)

**Using Gmail SMTP:**
```
SMTP Server: smtp.gmail.com
Port: 587
Username: your-email@gmail.com
Password: App-specific password (not your Gmail password)
```

---

## 🧪 **TESTING AUTHENTICATION**

### **Test Google OAuth:**
```
1. Click "Continue with Google"
2. Select your Google account
3. Grant permissions
4. ✅ Should redirect to /splash → /home
```

### **Test Email Link:**
```
1. Enter any valid email address
2. Click "Send OTP to Email"
3. Check your email inbox
4. Click the "Sign In" link in email
5. ✅ Should auto-login and redirect to /splash → /home
```

### **Test Protected Routes:**
```
1. Logout from app
2. Try accessing /home directly
3. ✅ Should redirect to / (login page)
```

### **Test Onboarding:**
```
1. Login with a new Google account
2. ✅ Should see 4-slide onboarding after splash
3. Logout and login again
4. ✅ Should skip onboarding and go straight to /home
```

---

## 🐛 **TROUBLESHOOTING**

### **Google Sign-In Not Working:**
```
Error: "This app is not verified"
Solution: Add test users in Firebase Console:
  1. Authentication → Settings → Authorized domains
  2. Add your domain
  3. Or publish your app for verification
```

### **Email Not Sending:**
```
Error: No email received
Solution: 
  1. Check spam/junk folder
  2. Verify Email/Password provider is enabled
  3. Check Firebase Console → Authentication → Users (user should appear)
  4. Try different email provider (Gmail, Outlook, etc.)
```

### **Email Link Not Working:**
```
Error: "Invalid action code"
Solution:
  1. Link expires after 60 minutes - request new link
  2. Link can only be used once - request new link
  3. Make sure you're opening link in same browser
  4. Clear browser cache and try again
```

### **Redirect Not Working:**
```
Error: Stuck on /verify-otp
Solution:
  1. Make sure email link opens in same browser where you requested it
  2. Check browser console for errors
  3. Verify actionCodeSettings URL in AuthContext.tsx
```

---

## 📊 **FIREBASE QUOTAS (Free Tier)**

| Feature | Free Tier Limit |
|---------|----------------|
| Google OAuth Sign-Ins | **Unlimited** ✅ |
| Email Link Sign-Ins | **Unlimited** ✅ |
| Monthly Active Users | **Unlimited** ✅ |
| Authentication Storage | **50,000 users** |
| Emails Sent/Day | **100 emails** (via Firebase) |

**Note:** For production apps with high email volume, configure custom SMTP.

---

## 🚀 **DEPLOYMENT CHECKLIST**

Before deploying to production:

- [ ] Replace Firebase config in `/src/app/lib/firebase.ts`
- [ ] Enable Google OAuth in Firebase Console
- [ ] Enable Email Link authentication in Firebase Console
- [ ] Add production domain to Authorized Domains
- [ ] Customize email templates (optional)
- [ ] Set up custom SMTP (optional, for high volume)
- [ ] Test authentication flows thoroughly
- [ ] Configure Firebase Security Rules (if using Firestore/Storage)

---

## 💡 **OPTIONAL ENHANCEMENTS**

### **Add More Sign-In Methods:**
Firebase supports many providers:
- ✅ Google (implemented)
- ✅ Email Link (implemented)
- GitHub
- Facebook
- Twitter/X
- Microsoft
- Apple
- Phone Number
- Anonymous

### **Add User Profile:**
Store additional user data in Firestore:
```typescript
// After successful login
const user = auth.currentUser;
if (user) {
  await setDoc(doc(db, "users", user.uid), {
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    createdAt: serverTimestamp(),
  });
}
```

### **Add Email Verification:**
Require users to verify their email before accessing app:
```typescript
if (user && !user.emailVerified) {
  await sendEmailVerification(user);
}
```

---

## 🎉 **YOU'RE ALL SET!**

Your DaySync app now has:
- ✅ Production-ready Firebase Authentication
- ✅ Google OAuth (instant login)
- ✅ Email magic links (passwordless)
- ✅ Beautiful onboarding for new users
- ✅ Protected routes
- ✅ Session persistence
- ✅ Gen-Z aesthetic UI
- ✅ Mobile responsive

**Next Steps:**
1. Create a Firebase project
2. Copy your config to `firebase.ts`
3. Enable Google & Email authentication
4. Test the flows
5. Deploy and share with students! 🚀

---

## 📚 **HELPFUL RESOURCES**

- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [Google Sign-In Setup](https://firebase.google.com/docs/auth/web/google-signin)
- [Email Link Authentication](https://firebase.google.com/docs/auth/web/email-link-auth)
- [Firebase Console](https://console.firebase.google.com/)

---

**Made with 💕 for students who slay! 🔥**
