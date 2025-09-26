import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDb9SD1vIyxEJHZjoGKGLtN0wRbn775BII",
  authDomain: "previousq2.firebaseapp.com",
  databaseURL: "https://previousq2-default-rtdb.firebaseio.com",
  projectId: "previousq2",
  storageBucket: "previousq2.firebasestorage.app",
  messagingSenderId: "1080120595675",
  appId: "1:1080120595675:web:8c0213aa10bc2b5b3728fe"
};

let app: FirebaseApp;
if (!getApps().length) {
    app = initializeApp(firebaseConfig);
} else {
    app = getApps()[0];
}

const db = getDatabase(app);

export { app, db };
