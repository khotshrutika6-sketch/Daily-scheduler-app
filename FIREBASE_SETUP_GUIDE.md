# 🔥 Firebase Setup Guide for DaySync

## ✅ **Quick Fix for "API Key Not Valid" Error**

You're seeing this error because Firebase needs to be configured with your actual project credentials.

---

## 🚀 **COMPLETE SETUP (5 Minutes)**

### **Step 1: Create Firebase Project** 

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: **"DaySync"** (or your choice)
4. Click **Continue**
5. (Optional) Enable Google Analytics
6. Click **Create project**
7. Wait for project to be created (30 seconds)
8. Click **Continue**

---

### **Step 2: Register Web App**

1. In your Firebase project dashboard, click the **Web icon `</>`** (below the Firebase logo)
2. Register app:
   - App nickname: **"DaySync Web"**
   - ✅ Check **"Also set up Firebase Hosting"** (optional)
   - Click **Register app**

3. **Copy the Firebase Config!** You'll see something like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "daysync-12345.firebaseapp.com",
  projectId: "daysync-12345",
  storageBucket: "daysync-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456..."
};
```

4. **IMPORTANT:** Copy this entire object! You'll need it in the next step.

5. Click **Continue to console**

---

### **Step 3: Update Your App**

1. Open your code editor
2. Navigate to file: `/src/app/lib/firebase.ts`
3. **Replace** the placeholder config with YOUR config:

**BEFORE (placeholder):**
```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

**AFTER (your actual config):**
```typescript
const firebaseConfig = {
  apiKey: "AIzaSyD...",           // Your actual API key
  authDomain: "daysync-12345.firebaseapp.com",
  projectId: "daysync-12345",
  storageBucket: "daysync-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456..."
};
```

4. **Save the file** (Ctrl+S or Cmd+S)

---

### **Step 4: Enable Authentication Providers**

#### **Enable Google OAuth:**

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **Get Started** (if first time)
3. Click **Sign-in method** tab
4. Click **Google** provider
5. Toggle **Enable**
6. Select a **Project support email** (your email)
7. Click **Save**

#### **Enable Email Link (Magic Link):**

1. Still in **Sign-in method** tab
2. Click **Email/Password** provider
3. Toggle **Enable**
4. Toggle ON **"Email link (passwordless sign-in)"**
5. Click **Save**

---

### **Step 5: Configure Authorized Domains**

1. In Firebase Console → **Authentication** → **Settings** tab
2. Scroll to **Authorized domains**
3. You should see `localhost` already added
4. For production, click **Add domain** and add your domain (e.g., `daysync.app`)

---

### **Step 6: Test Your App!**

1. **Refresh your browser** (hard refresh: Ctrl+Shift+R)
2. You should now see the **DaySync login page** (not the Firebase setup screen)
3. Try logging in:
   - **Google:** Click "Continue with Google" → Select account → Success!
   - **Email:** Enter email → Check inbox → Click link → Success!

---

## ✅ **Verification Checklist**

After setup, verify:

- ✅ No "API Key Not Valid" error
- ✅ Login page loads correctly
- ✅ "Continue with Google" button works
- ✅ Email login sends magic link
- ✅ Can successfully authenticate

---

## 🎨 **Optional: Customize Email Templates**

Make the authentication emails match your brand:

1. Firebase Console → **Authentication** → **Templates**
2. Click **Email link sign-in** template
3. Customize:
   - From name: "DaySync"
   - Reply-to email: your email
   - Subject: "Sign in to DaySync 🚀"
   - Body: Customize the message
4. Click **Save**

---

## 🔒 **Security Best Practices**

### **1. Protect API Keys (Already Done!)**
✅ Firebase API keys are safe to expose in client code
✅ They're restricted by domain in Firebase Console

### **2. Set Up App Check (Recommended)**

Protect your app from abuse:

1. Firebase Console → **Build** → **App Check**
2. Click **Get Started**
3. Register your web app
4. Choose **reCAPTCHA v3** or **reCAPTCHA Enterprise**
5. Follow setup wizard

### **3. Configure Rate Limits**

Prevent abuse:

1. Firebase Console → **Authentication** → **Settings**
2. Click **SMS/Email enumeration protection** → **Enable**

---

## 📊 **Firebase Free Tier Limits**

Perfect for getting started:

| Feature | Free Tier Limit |
|---------|----------------|
| **Monthly Active Users** | 50,000 MAU |
| **Google Sign-in** | Unlimited |
| **Email Sign-in** | Unlimited |
| **Email Sends** | ~100/day (via Firebase) |
| **Storage** | 1 GB |
| **Bandwidth** | 10 GB/month |

---

## 🚀 **Advanced: Custom Email SMTP (Optional)**

For production apps, use your own email server:

1. Firebase Console → **Authentication** → **Templates**
2. Click **SMTP settings**
3. Enter your SMTP server details:
   - Host: `smtp.gmail.com` (for Gmail)
   - Port: `587`
   - Username: your email
   - Password: app password
4. Click **Save**

**Recommended Services:**
- SendGrid (100 emails/day free)
- Mailgun (5,000 emails/month free)
- AWS SES (62,000 emails/month free)

---

## 🔍 **Troubleshooting**

### **"Firebase: No Firebase App '[DEFAULT]' has been created"**

**Solution:** Make sure you've updated `/src/app/lib/firebase.ts` with your actual config.

### **"auth/configuration-not-found"**

**Solution:** Enable Email/Password authentication in Firebase Console.

### **"auth/unauthorized-domain"**

**Solution:** 
1. Firebase Console → Authentication → Settings → Authorized domains
2. Add your domain (e.g., `localhost` for dev)

### **Email link not working**

**Solutions:**
1. Check spam/junk folder
2. Ensure Email Link is enabled (not just Email/Password)
3. Wait a few minutes for email delivery
4. Try resending the link

### **Google login popup blocked**

**Solution:**
1. Allow popups in browser settings
2. Or click "Continue with Google" again

---

## 🎯 **Next Steps After Setup**

1. ✅ Test both login methods (Google + Email)
2. ✅ Try logging out and back in
3. ✅ Test on different devices/browsers
4. ✅ Customize email templates
5. ✅ Set up App Check for security
6. ✅ Configure custom domain for production

---

## 📚 **Useful Resources**

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Auth Docs](https://firebase.google.com/docs/auth)
- [Firebase Console](https://console.firebase.google.com/)
- [Firebase Pricing](https://firebase.google.com/pricing)
- [Firebase Support](https://firebase.google.com/support)

---

## 💡 **Pro Tips**

### **Tip 1: Use Firebase Emulator (Development)**
Test locally without using live Firebase:
```bash
npm install -g firebase-tools
firebase init emulators
firebase emulators:start
```

### **Tip 2: Monitor Authentication**
See real-time auth events:
1. Firebase Console → **Authentication** → **Users**
2. View all registered users
3. Monitor sign-in activity

### **Tip 3: Export User Data**
Backup your users:
1. Firebase Console → **Authentication** → **Users**
2. Click **⋮** (three dots) → **Download data**

---

## ✅ **You're All Set!**

Your DaySync app now has:
- ✅ Google OAuth (one-click login)
- ✅ Email Magic Link (passwordless)
- ✅ Secure authentication
- ✅ Session management
- ✅ Production-ready backend

**Start building amazing features! 🚀**

---

## 🆘 **Still Having Issues?**

If you're stuck:

1. Check browser console for errors (F12)
2. Check Firebase Console → **Authentication** → **Users** tab
3. Verify all steps above are completed
4. Try incognito/private browsing mode
5. Clear browser cache and cookies

**Common mistakes:**
- ❌ Forgot to enable Google provider
- ❌ Forgot to enable Email Link option
- ❌ Used wrong config (copied example instead of actual)
- ❌ Didn't save firebase.ts file
- ❌ Didn't refresh browser

---

**Happy coding! May your auth be secure and your users be happy! 🎉**
