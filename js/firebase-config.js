
/* ==========================================
   PROGRESS_OS
   Firebase Configuration
   ========================================== */

import { initializeApp }
from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth, GoogleAuthProvider }
from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


/* Firebase Configuration */

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyBZIgaHaZyyqdEH9NebQ5IIVaOYOfZbqZs",
  authDomain: "processos-33f30.firebaseapp.com",
  projectId: "processos-33f30",
  storageBucket: "processos-33f30.firebasestorage.app",
  messagingSenderId: "593137402771",
  appId: "1:593137402771:web:de5053445e4d78d3e41e66",
  measurementId: "G-M4K4VZV1EJ"
};

/* Initialize Firebase */

const app = initializeApp(firebaseConfig);


/* Initialize Authentication */

const auth = getAuth(app);

const provider = new GoogleAuthProvider();


/* Initialize Firestore */

const db = getFirestore(app);


/* Export Firebase Services */

export { app, auth, provider, db };


console.log("Firebase initialized successfully");
