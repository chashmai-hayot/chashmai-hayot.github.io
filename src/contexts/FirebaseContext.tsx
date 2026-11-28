import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  onAuthStateChanged,
  signInAnonymously,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { APP_CONFIG } from '../config';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isAnonymousEditor: boolean;
  hasCloudEditorAccess: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signInAnonymouslyEditor: () => Promise<{ user: User | null; errorCode?: string }>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(undefined);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAnonymousEditor, setIsAnonymousEditor] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (!currentUser) {
        setIsAdmin(false);
        setIsAnonymousEditor(false);
        setAuthReady(true);
        return;
      }

      if (currentUser.isAnonymous) {
        setIsAdmin(false);
        setIsAnonymousEditor(true);
        setAuthReady(true);
        return;
      }

      setIsAnonymousEditor(false);

      // Check admin status (bootstrapped email or /admins/{uid} record)
      const isBootstrapped =
        Boolean(currentUser.emailVerified) &&
        currentUser.email === APP_CONFIG.BOOTSTRAP_ADMIN_EMAIL;

      let adminMatch = isBootstrapped;
      if (!adminMatch && currentUser.emailVerified) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
          adminMatch = adminSnap.exists();
        } catch {
          adminMatch = false;
        }
      }
      setIsAdmin(adminMatch);

      // Sync user profile document strictly matching firebase-blueprint.json
      if (currentUser.emailVerified) {
        const userRef = doc(db, 'users', currentUser.uid);
        try {
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: currentUser.uid,
              displayName: (currentUser.displayName || 'Участник').slice(0, 120),
              email: (currentUser.email || '').slice(0, 160),
              photoURL: (currentUser.photoURL || '').slice(0, 500),
              role: 'supporter',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(userRef, {
              displayName: (currentUser.displayName || 'Участник').slice(0, 120),
              photoURL: (currentUser.photoURL || '').slice(0, 500),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          console.warn('User profile sync skipped:', err);
        }
      }

      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (): Promise<User | null> => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In failed.';
      setAuthError(msg);
      return null;
    }
  };

  const signInAnonymouslyEditor = async (): Promise<{
    user: User | null;
    errorCode?: string;
  }> => {
    setAuthError(null);
    try {
      if (auth.currentUser?.isAnonymous) {
        setIsAnonymousEditor(true);
        return { user: auth.currentUser };
      }
      const result = await signInAnonymously(auth);
      setIsAnonymousEditor(true);
      return { user: result.user };
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : undefined;
      const msg = err instanceof Error ? err.message : 'Anonymous sign-in failed.';
      setAuthError(msg);
      return { user: null, errorCode: code };
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setIsAnonymousEditor(false);
      setIsAdmin(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign out failed.';
      setAuthError(msg);
    }
  };

  const clearAuthError = () => setAuthError(null);
  const hasCloudEditorAccess = isAdmin || isAnonymousEditor;

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        isAnonymousEditor,
        hasCloudEditorAccess,
        authError,
        signInWithGoogle,
        signInAnonymouslyEditor,
        signOutUser,
        clearAuthError,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}

export { handleFirestoreError, OperationType };
