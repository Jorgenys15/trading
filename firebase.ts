import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  Auth,
  signInAnonymously, 
  signInWithCustomToken,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Default mock config if none provided (prevents crash in non-firebase envs)
const defaultFirebaseConfig = { 
  apiKey: "mock-key", 
  authDomain: "mock.firebaseapp.com", 
  projectId: "mock-project" 
};

const firebaseConfig = typeof window !== 'undefined' && window.__firebase_config 
  ? JSON.parse(window.__firebase_config) 
  : defaultFirebaseConfig;

export const appId = typeof window !== 'undefined' && window.__app_id 
  ? window.__app_id 
  : 'default-app-id';

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  
  auth = getAuth(app);
  db = getFirestore(app);
  
  // setLogLevel('debug'); // Uncomment for debugging
} catch (e) {
  console.error("Firebase initialization error:", e);
}

export { auth, db };

export const initializeAuth = (onUserAuth: (user: User | null) => void) => {
  if (!auth) {
    onUserAuth(null);
    return () => {};
  }

  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (user) {
      onUserAuth(user);
    } else {
      // Check if we are using the mock key. If so, don't try to sign in.
      if (firebaseConfig.apiKey === "mock-key") {
        console.warn("Using mock Firebase config (Demo Mode). Authentication disabled.");
        onUserAuth(null);
        return;
      }

      try {
        if (window.__initial_auth_token) {
          await signInWithCustomToken(auth, window.__initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (error) {
        console.error("Auto-sign-in failed:", error);
        onUserAuth(null);
      }
    }
  });

  return unsubscribe;
};