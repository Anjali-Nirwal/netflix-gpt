// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDdHtedcEKgXN_5cjCy7eCyouxhewQHFT4",
  authDomain: "netflixgpt-4602c.firebaseapp.com",
  projectId: "netflixgpt-4602c",
  storageBucket: "netflixgpt-4602c.firebasestorage.app",
  messagingSenderId: "1056894144828",
  appId: "1:1056894144828:web:e9fbfcb2b3f92409cb8e39",
  measurementId: "G-YZ2W25XP0K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);  

 export const auth = getAuth();