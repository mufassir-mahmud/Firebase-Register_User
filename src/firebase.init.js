// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBlFIuhOh3owcrO7uGli8SlGZUHWMbUWPE",
  authDomain: "explore-email-password-a-a2b7d.firebaseapp.com",
  projectId: "explore-email-password-a-a2b7d",
  storageBucket: "explore-email-password-a-a2b7d.firebasestorage.app",
  messagingSenderId: "88099480388",
  appId: "1:88099480388:web:af26d4a46a8f6470902d11"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);