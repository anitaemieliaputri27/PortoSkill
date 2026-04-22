import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { auth, db } from './firebase';

interface AuthContextType {
  user: any | null;
  loading: boolean;
  isAdmin: boolean;
  userRole: 'user' | 'mentor' | 'dev' | null;
  profile: any | null;
  subscription: {
    isPremium: boolean;
    endAt: any;
    daysLeft: number;
    plan: string;
  } | null;
}

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  loading: true, 
  isAdmin: false, 
  userRole: null,
  profile: null,
  subscription: null 
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'mentor' | 'dev' | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [subscription, setSubscription] = useState<any | null>(null);

  useEffect(() => {
    let unsubscribeSnapshot: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
        unsubscribeSnapshot = null;
      }

      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        
        unsubscribeSnapshot = onSnapshot(userDocRef, (doc) => {
          if (doc.exists()) {
            const data = doc.data();
            setProfile(data);
            setUserRole(data.role || 'user');
            
            // Check subscription
            if (data.isPremium && data.subscriptionEnd) {
              const end = data.subscriptionEnd.toDate();
              const now = new Date();
              const diffTime = end.getTime() - now.getTime();
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
              
              setSubscription({
                isPremium: diffDays > 0,
                endAt: data.subscriptionEnd,
                daysLeft: diffDays > 0 ? diffDays : 0,
                plan: data.subscriptionPlan
              });
            } else {
              setSubscription({ isPremium: false, endAt: null, daysLeft: 0, plan: 'free' });
            }
          } else {
            // Initial sync if doc doesn't exist
            syncInitialUserData(firebaseUser);
          }
          setLoading(false);
        });
      } else {
        setSubscription(null);
        setProfile(null);
        setUserRole(null);
        setLoading(false);
      }
    });

    const syncInitialUserData = async (fUser: User) => {
      const userDocRef = doc(db, 'users', fUser.uid);
      const providerId = fUser.providerData[0]?.providerId || 'email';
      const method = providerId === 'google.com' ? 'google' : 
                     providerId === 'facebook.com' ? 'facebook' : 'email';
      
      // Default to 'user' role unless it's a special dev account (logic added in login pages)
      await setDoc(userDocRef, {
        userId: fUser.uid,
        displayName: fUser.displayName || 'User',
        email: fUser.email,
        role: 'user',
        loginMethod: method,
        photoURL: fUser.photoURL,
        createdAt: serverTimestamp(),
        isPremium: false,
        subscriptionPlan: 'free'
      }, { merge: true });
    };

    return () => {
      unsubscribeAuth();
      if (unsubscribeSnapshot) unsubscribeSnapshot();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, userRole, profile, subscription }}>
      {children}
    </AuthContext.Provider>
  );
};
