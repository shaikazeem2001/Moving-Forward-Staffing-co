import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  GoogleAuthProvider, 
  signInWithPopup,
  sendPasswordResetEmail as firebaseSendPasswordResetEmail
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : (typeof process !== 'undefined' && process.env ? process.env : {});

// Exact Firebase project configuration provided by user
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || "AIzaSyC3xWvdTn7yFwb1yzlWzT_o_lP-IuRauBo",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "mfcs-82b91.firebaseapp.com",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "mfcs-82b91",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "mfcs-82b91.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "85294101917",
  appId: env.VITE_FIREBASE_APP_ID || "1:85294101917:web:23e4a4d2fea05cb4ffeb74",
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || "G-D3ZX1N7TV0"
};

let app = null;
let auth = null;
let db = null;
let analytics = null;
let googleProvider = null;
let isFirebaseInitialized = false;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });
  isFirebaseInitialized = true;
  console.log('[Firebase] Successfully initialized Firebase Auth & SQL Database Client for mfcs-82b91');

  // Initialize Analytics only in client browser context
  if (typeof window !== 'undefined') {
    import('firebase/analytics')
      .then(({ getAnalytics, isSupported }) => {
        isSupported().then((supported) => {
          if (supported) {
            analytics = getAnalytics(app);
            console.log('[Firebase] Analytics initialized successfully');
          }
        }).catch(() => {});
      })
      .catch(() => {});
  }
} catch (error) {
  console.warn('[Firebase] SDK init notice:', error.message);
  isFirebaseInitialized = false;
}

export { 
  app, 
  auth, 
  db,
  analytics,
  googleProvider, 
  isFirebaseInitialized,
  firebaseConfig,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  firebaseSignOut,
  signInWithPopup,
  firebaseSendPasswordResetEmail
};
