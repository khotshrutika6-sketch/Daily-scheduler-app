# ⚡ Quick Fix: "API Key Not Valid" Error

## 🔴 Error Message:
```
Error sending sign-in link: FirebaseError: 
Firebase: Error (auth/api-key-not-valid.-please-pass-a-valid-api-key.)
```

## ✅ What This Means:
Your app needs **actual Firebase credentials** to work. Currently it has placeholders.

---

## 🚀 **5-MINUTE FIX**

### **Step 1: Get Firebase Credentials**

1. Go to https://console.firebase.google.com/
2. Create new project (or select existing)
3. Click the **Web icon** `</>` to add a web app
4. Copy the **firebaseConfig** object

### **Step 2: Update Your Code**

1. Open: `/src/app/lib/firebase.ts`
2. Replace this:
   ```typescript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",  // ❌ Placeholder
     authDomain: "YOUR_AUTH_DOMAIN",
     // ... etc
   };
   ```

3. With YOUR actual config:
   ```typescript
   const firebaseConfig = {
     apiKey: "AIzaSyD...",  // ✅ Real API key
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456:web:abc123..."
   };
   ```

4. **Save the file**

### **Step 3: Enable Authentication**

In Firebase Console:

1. Go to **Authentication** → **Sign-in method**
2. Enable **Google** provider
3. Enable **Email/Password** provider
4. Toggle ON **"Email link (passwordless sign-in)"**

### **Step 4: Refresh Browser**

Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

---

## ✅ **Result:**

You should now see the **login page** instead of the Firebase setup screen!

- ✅ No more API key errors
- ✅ Google login works
- ✅ Email login sends magic links

---

## 📚 **Detailed Instructions:**

See `/FIREBASE_SETUP_GUIDE.md` for complete step-by-step guide.

---

## 🎯 **Currently Showing:**

Your app is showing a **Firebase Setup Screen** with instructions because it detected that Firebase isn't configured yet.

Once you add your credentials, it will automatically show the **DaySync Login Page** instead!

---

**That's it! Simple as that! 🎉**
