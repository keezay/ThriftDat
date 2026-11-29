
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    setPersistence,
    browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { auth, db } from "./firebase.js";

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value;
        const studentNumber = document.getElementById("studentNumber").value;
        const email = document.getElementById("email").value;
       const password = document.getElementById("password").value;
       const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
}
        

        
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            const user = userCredential.user;

            await setDoc(doc(db, "users", user.uid), {
                fullName: fullName,
                studentNumber: studentNumber,
                email: email,
                createdAt: serverTimestamp()
            });

            alert("Account created successfully!");
            registerForm.reset();

        } catch (error) {
            alert("Registration failed: " + error.message);
        }
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
           await setPersistence(auth, browserLocalPersistence);

           const userCredential = await signInWithEmailAndPassword(auth, email, password);

           await auth.authStateReady();

           console.log("Logged-in user UID:", userCredential.user.uid);
           console.log("Current Firebase user:", auth.currentUser);

           alert("Login successful! Welcome to ThriftDat!");
           alert("UID: " + auth.currentUser?.uid);
           window.location.href = "marketplace.html";
        } catch (error) {
            alert("Login failed: " + error.message);
        }
    });
}

// Show and Hide Password
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", function() {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.innerHTML = '<i data-lucide="eye-off"></i>';
        } else {
            passwordInput.type = "password";
            togglePassword.innerHTML = '<i data-lucide="eye"></i>';
        }
        lucide.createIcons();
    });
}

// Show and Hide Confirm Password
const confirmPasswordInput = document.getElementById("confirmPassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

if (toggleConfirmPassword && confirmPasswordInput) {
    toggleConfirmPassword.addEventListener("click", function() {
        if (confirmPasswordInput.type === "password") {
            confirmPasswordInput.type = "text";
            toggleConfirmPassword.innerHTML = '<i data-lucide="eye-off"></i>';
        } else {
            confirmPasswordInput.type = "password";
            toggleConfirmPassword.innerHTML = '<i data-lucide="eye"></i>';
        }
        lucide.createIcons();
    });
}
// Show and Hide Login Password
const loginPasswordInput = document.getElementById("loginPassword");
const toggleLoginPassword = document.getElementById("toggleLoginPassword");

if (toggleLoginPassword && loginPasswordInput) {
    toggleLoginPassword.addEventListener("click", function() {
        if (loginPasswordInput.type === "password") {
            loginPasswordInput.type = "text";
            toggleLoginPassword.innerHTML = '<i data-lucide="eye-off"></i>';
        } else {
            loginPasswordInput.type = "password";
            toggleLoginPassword.innerHTML = '<i data-lucide="eye"></i>';
        }

        lucide.createIcons();
    });
}