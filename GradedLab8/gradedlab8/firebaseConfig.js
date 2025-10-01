// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBIfEQHwdo3bdZB-gMp-BI3nmeU_FdjjiA",
  authDomain: "gradedlab8-ac588.firebaseapp.com",
  projectId: "gradedlab8-ac588",
  storageBucket: "gradedlab8-ac588.firebasestorage.app",
  messagingSenderId: "1032327472305",
  appId: "1:1032327472305:web:dc45480ccc88fe4883ae90",
  measurementId: "G-6X1GKBSW27"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);