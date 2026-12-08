import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseEnabled = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const app = firebaseEnabled ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null;

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

const WRITE_TIMEOUT_MS = 20_000;

/**
 * Firestore writes wait for the server forever when the database doesn't exist yet
 * or the network drops, which left the admin stuck on "Saving...". Fail with a clear message instead.
 */
export function withTimeout<T>(p: Promise<T>, ms = WRITE_TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(
      () =>
        reject(
          new Error(
            'Save timed out. Check that Firestore Database is created in Firebase (default database, Native mode) and that your internet is working, then try again.'
          )
        ),
      ms
    );
    p.then(
      (v) => { clearTimeout(t); resolve(v); },
      (e) => {
        clearTimeout(t);
        const code = (e as { code?: string })?.code;
        if (code === 'permission-denied') {
          reject(new Error('Firebase blocked the save. Update Firestore Rules to allow writes for signed-in users (see README).'));
        } else reject(e);
      }
    );
  });
}
