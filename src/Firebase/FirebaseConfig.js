import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB3c1Xf3Z_aQpq8ZDNtlKQkM2f5YhPnvxM",
  authDomain: "winter-cloth-donation-85ba3.firebaseapp.com",
  projectId: "winter-cloth-donation-85ba3",
  storageBucket: "winter-cloth-donation-85ba3.firebasestorage.app",
  messagingSenderId: "556470420903",
  appId: "1:556470420903:web:15c5e5a2ca72abbb942282",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
