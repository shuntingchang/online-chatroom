// config.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase, ref, push, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "chatroom-c4fa3.firebaseapp.com",
  databaseURL: "https://chatroom-c4fa3-default-rtdb.firebaseio.com",
  projectId: "chatroom-c4fa3",
  storageBucket: "chatroom-c4fa3.appspot.com",
  messagingSenderId: "799456365712",
  appId: "1:799456365712:web:b1534573d521563b069c15",
  measurementId: "G-B9EF76SNK4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const database = getDatabase(app);
export { ref, push, onValue };