import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA5bIzksVpOVWj5uOP2uS49A4LRRWpHAaM",
  authDomain: "iot-kelas.firebaseapp.com",
  databaseURL:
    "https://iot-kelas-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "iot-kelas",
  storageBucket: "iot-kelas.firebasestorage.app",
  messagingSenderId: "806752177639",
  appId: "1:806752177639:web:e8aeb7708f2b3d70404142",
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);
