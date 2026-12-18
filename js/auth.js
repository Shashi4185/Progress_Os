
/* ==========================================
   PROGRESS_OS
   Firebase Authentication
   ========================================== */

import { auth, provider } from "./firebase-config.js";

import {
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";


/* HTML Elements */

const loginButton = document.getElementById("login-btn");

const logoutButton = document.getElementById("logout-btn");

const userName = document.getElementById("user-name");


/* Google Login */

loginButton.addEventListener("click", async () => {

    try {

        const result = await signInWithPopup(auth, provider);

        console.log("Google login successful");

        console.log("User:", result.user.displayName);

    } catch (error) {

        console.error("Login failed:", error.code);

        alert(error.message);

    }

});


/* Logout */

logoutButton.addEventListener("click", async () => {

    try {

        await signOut(auth);

        console.log("Logout successful");

    } catch (error) {

        console.error("Logout failed:", error);

    }

});


/* Monitor Authentication Status */

onAuthStateChanged(auth, (user) => {

    if (user) {

        userName.textContent = "Welcome, " + user.displayName;

        loginButton.hidden = true;

        logoutButton.hidden = false;

    } else {

        userName.textContent = "Not signed in";

        loginButton.hidden = false;

        logoutButton.hidden = true;

    }

});
