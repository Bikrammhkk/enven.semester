import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCLmJDadp9kAqOKzv-IKsvEsop_MYPPhhY",
  authDomain: "previous2-b9566.firebaseapp.com",
  databaseURL: "https://previous2-b9566-default-rtdb.firebaseio.com",
  projectId: "previous2-b9566",
  storageBucket: "previous2-b9566.firebasestorage.app",
  messagingSenderId: "80578720931",
  appId: "1:80578720931:web:b0852f423c4d4d50efbb16"
};

let app: FirebaseApp;
if (!getApps().length) {
    app = initializeApp(firebaseConfig);
} else {
    app = getApps()[0];
}

const db = getDatabase(app);

export { app, db };
