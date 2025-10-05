// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// 🔥 Paste your Firebase config here
const firebaseConfig = {
    apiKey: "AIzaSyA9zPzXRxCVXRKBnVQW6MZozc1mz82nASk",
    authDomain: "signuppage-de8ba.firebaseapp.com",
    projectId: "signuppage-de8ba",
    storageBucket: "signuppage-de8ba.firebasestorage.app",
    messagingSenderId: "1060739712875",
    appId: "1:1060739712875:web:53b1a1867ced5a66cd6e2e"
  };
 

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);  // Firestore instance

// Elements
const signupForm = document.getElementById("signup-form");
const signinForm = document.getElementById("signin-form");
const messageEl = document.getElementById("message");
const userInfo = document.getElementById("user-info");
const welcome = document.getElementById("welcome");
const signoutBtn = document.getElementById("signout");

// SIGN UP
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  try {
    // Create user in Authentication
    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    // Update profile with displayName
    await updateProfile(userCred.user, { displayName: name });

    // Save user info to Firestore
    await setDoc(doc(db, "users", userCred.user.uid), {
      name: name,
      email: email,
      createdAt: serverTimestamp()
    });

    messageEl.style.color = "green";
    messageEl.textContent = "Account created & saved in Firestore!";
  } catch (error) {
    messageEl.style.color = "red";
    messageEl.textContent = error.message;
  }
});

// SIGN IN
signinForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("signin-email").value;
  const password = document.getElementById("signin-password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    messageEl.style.color = "green";
    messageEl.textContent = "Signed in successfully!";
  } catch (error) {
    messageEl.style.color = "red";
    messageEl.textContent = error.message;
  }
});

// AUTH STATE
onAuthStateChanged(auth, (user) => {
  if (user) {
    userInfo.style.display = "block";
    welcome.textContent = `Welcome, ${user.displayName || user.email}`;
  } else {
    userInfo.style.display = "none";
  }
});

// SIGN OUT
signoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  messageEl.textContent = "You have signed out.";
});


  
