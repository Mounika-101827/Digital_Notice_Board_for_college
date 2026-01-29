import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "",
  authDomain: "college-notice-board-eac90.firebaseapp.com",
  projectId: "college-notice-board-eac90",
  storageBucket: "college-notice-board-eac90.firebasestorage.app",
  messagingSenderId: "225329539924",
  appId: "1:225329539924:web:717cf9e8731b2a3a64f6c1"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);