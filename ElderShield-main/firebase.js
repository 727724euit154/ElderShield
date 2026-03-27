import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBwK7GH0HW2top3H2FOFT01BdOuPH_3MEU",
  authDomain: "eldershield-3aebe.firebaseapp.com",
  projectId: "eldershield-3aebe",
  storageBucket: "eldershield-3aebe.appspot.com",
  messagingSenderId: "248497113244",
  appId: "1:248497113244:web:ccd6ad5d1c14a73f890559",
  measurementId: "G-L8EB0L84VY",

  databaseURL: "https://eldershield-3aebe-default-rtdb.asia-southeast1.firebasedatabase.app"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);