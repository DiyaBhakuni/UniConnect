
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
  signOut,
  deleteUser
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  writeBatch,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// 1. FIREBASE CONFIGURATION
const firebaseConfig = {
  apiKey: "AIzaSyDyEgjssG74fssUfcHS22NwKGc2oGMvINA",
  authDomain: "campusservice2003.firebaseapp.com",
  databaseURL: "https://campusservice2003-default-rtdb.firebaseio.com",
  projectId: "campusservice2003",
  storageBucket: "campusservice2003.firebasestorage.app",
  messagingSenderId: "876601038884",
  appId: "1:876601038884:web:cad515aa7823d09b6620b1",
  measurementId: "G-4E42R19J2F"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// 2. HTML ELEMENTS
const authLayout = document.getElementById("authLayout");
const dashboard = document.getElementById("dashboard");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");
const message = document.getElementById("message");

const loginSubmit = document.getElementById("loginSubmit");
const signupSubmit = document.getElementById("signupSubmit");

let signupInProgress = false;

// 3. SHOW MESSAGES
function showMessage(text, type = "error") {
  message.textContent = text;
  message.className = `message ${type}`;
}

function clearMessage() {
  message.textContent = "";
  message.className = "message";
}

// 4. LOGIN / SIGNUP SWITCHING
function setMode(mode) {
  const isSignup = mode === "signup";

  loginForm.classList.toggle("hidden", isSignup);
  signupForm.classList.toggle("hidden", !isSignup);

  loginTab.classList.toggle("active", !isSignup);
  signupTab.classList.toggle("active", isSignup);

  pageTitle.textContent = isSignup
    ? "Create your account"
    : "Welcome back!";

  pageDescription.textContent = isSignup
    ? "Register using your details and Student ID."
    : "Sign in using your Student ID and password.";

  clearMessage();
}

loginTab.addEventListener("click", () => setMode("login"));
signupTab.addEventListener("click", () => setMode("signup"));

document.getElementById("createAccountLink")
  .addEventListener("click", () => setMode("signup"));

document.getElementById("signInLink")
  .addEventListener("click", () => setMode("login"));

// 5. SHOW / HIDE PASSWORD
document.querySelectorAll(".show-password").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    if (!input) return;

    const isVisible = input.type === "text";

    input.type = isVisible ? "password" : "text";
    button.textContent = isVisible ? "Show" : "Hide";
  });
});

// 6. STUDENT ID NORMALIZATION
function normalizeStudentId(studentId) {
  return studentId.trim().toLowerCase();
}

// Firebase Auth alias for Student ID login
function makeLoginAlias(studentId) {
  const encoded = encodeURIComponent(normalizeStudentId(studentId));
  return `student-${encoded}@campusflow.local`;
}

// 7. FRIENDLY ERRORS
function getErrorMessage(error) {
  console.error("Firebase error:", error.code, error.message);

  switch (error.code) {
    case "auth/email-already-in-use":
      return "This Student ID already has an account. Please sign in.";

    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect Student ID or password.";

    case "auth/weak-password":
      return "Please choose a stronger password.";

    case "auth/invalid-email":
      return "Please check the entered Student ID.";

    case "auth/network-request-failed":
      return "Network error. Check your internet connection.";

    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";

    case "permission-denied":
    case "firestore/permission-denied":
      return "Firebase permission denied. Check Firestore rules.";

    default:
      return error.message || "Something went wrong. Please try again.";
  }
}

// 8. SIGN UP
signupForm.addEventListener("submit", async event => {
  event.preventDefault();
  clearMessage();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const studentId = document.getElementById("signupStudentId").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("signupConfirmPassword").value;

  if (!name || !email || !studentId || !password || !confirmPassword) {
    showMessage("Please fill in all fields.");
    return;
  }

  if (password.length < 6) {
    showMessage("Password must contain at least 6 characters.");
    return;
  }

  if (password !== confirmPassword) {
    showMessage("Passwords do not match.");
    return;
  }

  const studentIdKey = normalizeStudentId(studentId);
  const aliasEmail = makeLoginAlias(studentId);

  signupInProgress = true;
  signupSubmit.disabled = true;
  signupSubmit.textContent = "Creating account...";

  let createdUser = null;

  try {
    // Create Firebase Authentication account first
    const credential = await createUserWithEmailAndPassword(
      auth,
      aliasEmail,
      password
    );

    createdUser = credential.user;

    // Create profile and Student ID registry in one batch
    const profileRef = doc(db, "students", createdUser.uid);
    const registryRef = doc(db, "studentIds", studentIdKey);

    const batch = writeBatch(db);

    batch.set(profileRef, {
      uid: createdUser.uid,
      name,
      email,
      studentId,
      studentIdKey,
      createdAt: serverTimestamp()
    });

    // Must match the existing Firestore rule: only uid is allowed
    batch.set(registryRef, {
      uid: createdUser.uid
    });

    await batch.commit();

    showMessage("Account created successfully!", "success");
    signupForm.reset();

    showDashboard(
      { name, studentId },
      createdUser
    );

  } catch (error) {
    console.error("Signup error:", error);

    if (createdUser) {
      try {
        await deleteUser(createdUser);
      } catch (deleteError) {
        console.error("Account cleanup error:", deleteError);
        showMessage(
          "Signup failed. Check Firebase Authentication before retrying."
        );
        return;
      }
    }

    showMessage(getErrorMessage(error));

  } finally {
    signupInProgress = false;
    signupSubmit.disabled = false;
    signupSubmit.innerHTML = 'Create account <span>→</span>';
  }
});

// 9. LOGIN
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  clearMessage();

  const studentId = document.getElementById("loginStudentId").value.trim();
  const password = document.getElementById("loginPassword").value;
  const rememberMe = document.getElementById("rememberMe").checked;

  if (!studentId || !password) {
    showMessage("Enter your Student ID and password.");
    return;
  }

  loginSubmit.disabled = true;
  loginSubmit.textContent = "Signing in...";

  try {
    await setPersistence(
      auth,
      rememberMe
        ? browserLocalPersistence
        : browserSessionPersistence
    );

    const credential = await signInWithEmailAndPassword(
      auth,
      makeLoginAlias(studentId),
      password
    );

    const profileRef = doc(db, "students", credential.user.uid);
    const profileSnapshot = await getDoc(profileRef);

    if (!profileSnapshot.exists()) {
      await signOut(auth);
      showMessage("Student profile not found. Please contact support.");
      return;
    }

    const profile = profileSnapshot.data();

    if (
      normalizeStudentId(profile.studentId || "") !==
      normalizeStudentId(studentId)
    ) {
      await signOut(auth);
      showMessage("Student ID does not match the account.");
    }

  } catch (error) {
    console.error("Login error:", error);
    showMessage(getErrorMessage(error));

  } finally {
    loginSubmit.disabled = false;
    loginSubmit.innerHTML = 'Login <span>→</span>';
  }
});

// 10. DASHBOARD
function showDashboard(profile, user) {
  authLayout.classList.add("hidden");
  dashboard.classList.remove("hidden");

  document.getElementById("dashboardName").textContent =
    profile?.name || user.displayName || "Student";

  document.getElementById("dashboardRole").textContent =
    `Student ID: ${profile?.studentId || "Not available"}`;
}

function showLoginPage() {
  dashboard.classList.add("hidden");
  authLayout.classList.remove("hidden");
  setMode("login");
}

// 11. RESTORE SESSION / AUTH STATE
onAuthStateChanged(auth, async user => {
  if (!user) {
    showLoginPage();
    return;
  }

  // Avoid checking an incomplete profile during signup
  if (signupInProgress) return;

  try {
    const profileRef = doc(db, "students", user.uid);
    const profileSnapshot = await getDoc(profileRef);

    if (!profileSnapshot.exists()) {
      if (signupInProgress) return;

      await signOut(auth);
      showMessage("Student profile not found. Please sign up again.");
      return;
    }

    showDashboard(profileSnapshot.data(), user);

  } catch (error) {
    console.error("Profile loading error:", error);

    dashboard.classList.add("hidden");
    authLayout.classList.remove("hidden");

    showMessage(getErrorMessage(error));
  }
});

// 12. LOG OUT
document.getElementById("logoutButton").addEventListener("click", async () => {
  try {
    await signOut(auth);

    showLoginPage();
    loginForm.reset();
    signupForm.reset();

  } catch (error) {
    console.error("Logout error:", error);
    showMessage(getErrorMessage(error));
  }
});

// 13. FORGOT PASSWORD
document.getElementById("forgotPassword").addEventListener("click", () => {
  showMessage(
    "Password reset by email is not configured for Student ID login yet. Please contact your administrator."
  );
});

// Start on Login form
setMode("login");
