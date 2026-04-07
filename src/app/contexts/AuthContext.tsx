import { createContext, useContext, useEffect, useState } from 'react';
import { 
  User,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailLink,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithOTP: (email: string) => Promise<{ error: any }>;
  verifyEmailLink: () => Promise<void>;
  signOut: () => Promise<void>;
  isNewUser: boolean;
  markOnboardingComplete: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isNewUser, setIsNewUser] = useState(false);

  useEffect(() => {
    // Check if user is signing in with email link
    if (isSignInWithEmailLink(auth, window.location.href)) {
      // Get email from localStorage
      const email = window.localStorage.getItem('emailForSignIn');
      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then((result) => {
            // Clear email from storage
            window.localStorage.removeItem('emailForSignIn');
            setUser(result.user);
            
            // Check if new user
            const hasSeenOnboarding = localStorage.getItem(`onboarding_${result.user.uid}`);
            setIsNewUser(!hasSeenOnboarding);
          })
          .catch((error) => {
            console.error('Error signing in with email link:', error);
          });
      }
    }

    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      
      // Check if user is new
      if (user) {
        const hasSeenOnboarding = localStorage.getItem(`onboarding_${user.uid}`);
        setIsNewUser(!hasSeenOnboarding);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  };

  const signInWithOTP = async (email: string) => {
    const actionCodeSettings = {
      url: `${window.location.origin}/auth/callback`,
      handleCodeInApp: true,
    };

    try {
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      // Save email to localStorage to complete sign-in
      window.localStorage.setItem('emailForSignIn', email);
      return { error: null };
    } catch (error: any) {
      console.error('Error sending sign-in link:', error);
      return { error };
    }
  };

  const verifyEmailLink = async () => {
    // This is handled in the useEffect above
    return Promise.resolve();
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const markOnboardingComplete = () => {
    if (user) {
      localStorage.setItem(`onboarding_${user.uid}`, 'true');
      setIsNewUser(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signInWithGoogle,
        signInWithOTP,
        verifyEmailLink,
        signOut,
        isNewUser,
        markOnboardingComplete,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
