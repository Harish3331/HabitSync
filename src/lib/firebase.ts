import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  projectId: "habitsync-9bfya",
  appId: "1:904896052989:web:c492c96d481200521c4894",
  storageBucket: "habitsync-9bfya.firebasestorage.app",
  apiKey: "AIzaSyA0fViZUoqZitsgog48X9JcC3cVd9rAwaI",
  authDomain: "habitsync-9bfya.firebaseapp.com",
  messagingSenderId: "904896052989",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, storage, googleProvider };
