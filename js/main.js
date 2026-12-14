
import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// Select navigation elements
const loginLink = document.getElementById("login-link");
const userEmail = document.getElementById("user-email");
const logoutBtn = document.getElementById("logout-btn");

// Monitor authentication status
onAuthStateChanged(auth, (user) => {

    if (user) {

        // Customer is logged in
        loginLink.hidden = true;
        userEmail.textContent = user.email;
        logoutBtn.hidden = false;

    } else {

        // Customer is logged out
        loginLink.hidden = false;
        userEmail.textContent = "";
        logoutBtn.hidden = true;

    }
});

// Logout functionality
logoutBtn.addEventListener("click", async () => {

    try {

        await signOut(auth);

        window.location.href = "login.html";

    } catch (error) {

        console.error("Logout error:", error);
        alert("Unable to log out. Please try again.");

    }

});
