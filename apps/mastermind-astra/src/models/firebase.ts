import {initializeApp, getApps, FirebaseApp} from 'firebase/app';
import {
    getAuth,
    indexedDBLocalPersistence,
    initializeAuth,
} from 'firebase/auth';
import {getStorage} from 'firebase/storage';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyCxA6v5h2v1NFy3ua1NteIDZwqyorH-AYE",
  authDomain: "mastermind-ai-89d29.firebaseapp.com",
  projectId: "mastermind-ai-89d29",
  storageBucket: "mastermind-ai-89d29.firebasestorage.app",
  messagingSenderId: "1041760855622",
  appId: "1:1041760855622:web:846e949d728fdbb57a0c47",
  measurementId: "G-2EL405KFY5"
};

// export const firebaseApp: FirebaseApp =
//     getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

//export const storage = getStorage(firebaseApp);
