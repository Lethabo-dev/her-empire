
import { auth, db } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// Select HTML elements
const authForm = document.getElementById("auth-form");
const authTitle = document.getElementById("auth-title");
const authDescription = document.getElementById("auth-description");
const authSubmit = document.getElementById("auth-submit");
const authMessage = document.getElementById("auth-message");
const toggleAuth = document.getElementById("toggle-auth");
const switchText = document.getElementById("switch-text");
const nameGroup = document.getElementById("name-group");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const password = document.getElementById("password");

let isRegistering = false;

// Switch between login and registration
toggleAuth.addEventListener("click", () => {
    isRegistering = !isRegistering;

    authMessage.textContent = "";
    authForm.reset();

    if (isRegistering) {
        authTitle.textContent = "Join the Empire";
        authDescription.textContent =
            "Create your account and start shopping with confidence.";

        authSubmit.textContent = "Create Account";
        switchText.textContent = "Already have an account?";
        toggleAuth.textContent = "Sign In";

        nameGroup.hidden = false;
        fullName.required = true;
        password.autocomplete = "new-password";

    } else {
        authTitle.textContent = "Welcome Back";
        authDescription.textContent =
            "Sign in to continue your shopping experience.";

        authSubmit.textContent = "Sign In";
        switchText.textContent = "Don't have an account?";
        toggleAuth.textContent = "Create Account";

        nameGroup.hidden = true;
        fullName.required = false;
        password.autocomplete = "current-password";
    }
});

// Display authentication messages
function showMessage(message, type) {
    authMessage.textContent = message;
    authMessage.className = type;
}

// Handle form submission
authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const userEmail = email.value.trim();
    const userPassword = password.value;
    const userName = fullName.value.trim();

    if (isRegistering && !userName) {
        showMessage("Please enter your full name.", "error");
        return;
    }

    authSubmit.disabled = true;
    toggleAuth.disabled = true;
    showMessage("Please wait...", "");

    try {
        if (isRegistering) {

            // Create Firebase account
            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    userEmail,
                    userPassword
                );

            const user = userCredential.user;

            // Update customer profile
            await updateProfile(user, {
                displayName: userName
            });

            // Save customer details to Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                fullName: userName,
                email: user.email,
                createdAt: serverTimestamp()
            });

            showMessage(
                "Account created successfully! Welcome to HER EMPIRE.",
                "success"
            );

        } else {

            // Sign in existing customer
            await signInWithEmailAndPassword(
                auth,
                userEmail,
                userPassword
            );

            showMessage(
                "Login successful! Welcome back.",
                "success"
            );
        }

        // Redirect customer to shop
        setTimeout(() => {
            window.location.href = "shop.html";
        }, 1500);

    } catch (error) {
        console.error("Authentication error:", error);

        let message = "Something went wrong. Please try again.";

        switch (error.code) {
            case "auth/email-already-in-use":
                message = "This email already has an account.";
                break;

            case "auth/invalid-email":
                message = "Please enter a valid email address.";
                break;

            case "auth/weak-password":
                message = "Your password must contain at least 6 characters.";
                break;

            case "auth/invalid-credential":
            case "auth/wrong-password":
            case "auth/user-not-found":
                message = "Incorrect email or password.";
                break;

            case "auth/network-request-failed":
                message = "Please check your internet connection.";
                break;

            case "permission-denied":
                message = "Unable to save your profile. Please contact support.";
                break;
        }

        showMessage(message, "error");
        authSubmit.disabled = false;
        toggleAuth.disabled = false;
    }
});
