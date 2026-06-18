import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getDatabase,
  ref,
  set,
  get,
  onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBiPtD1xYhRUKo0TQFCHfpigv3TMZ8DpVM",
  authDomain: "chesshoss.firebaseapp.com",
  databaseURL: "https://chesshoss-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "chesshoss",
  storageBucket: "chesshoss.firebasestorage.app",
  messagingSenderId: "263639471118",
  appId: "1:263639471118:web:0b5d3ac4ad12b14e73985f",
  measurementId: "G-TTCN1FSMVX"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// نجعل الدوال متاحة في game.html
window.db = db;
window.dbRef = ref;
window.dbSet = set;
window.dbGet = get;
window.dbOnValue = onValue;

console.log("Firebase Connected");
console.log("dbRef =", window.dbRef);