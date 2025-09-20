// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBoOW9H7XXKY0b5Cw2Sbie6iWDLRAqBSxY",
  authDomain: "blogapp-1d882.firebaseapp.com",
  projectId: "blogapp-1d882",
  storageBucket: "blogapp-1d882.firebasestorage.app",
  messagingSenderId: "154357872312",
  appId: "1:154357872312:web:a773d163ef888a1581264d",
  measurementId: "G-35HSRN3D02",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export async function googleAuth() {
  try {
    let data = await signInWithPopup(auth, provider);
    // console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}
