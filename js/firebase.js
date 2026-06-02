import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup
} from
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDKI6KhsCVNL8SUeBEHaHvD1PCnLx0gO_g",
  authDomain: "bt-315bc.firebasestorage.app",
  projectId: "bt-315bc",
  appId: "1:556350281446:android:2c0552cbc372f49f604d27"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();

export function loginWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function loginWithFacebook() {
  return signInWithPopup(auth, facebookProvider);
}
