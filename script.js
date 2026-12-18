// =====================================
// CONCEPTMAP - GLOBAL SCRIPT
// =====================================


// =====================================
// HOME PAGE
// =====================================

function startLearning() {
    window.location.href = "subjects.html";
}

function viewMap() {
    window.location.href = "subjects.html";
}


// =====================================
// SUBJECTS PAGE
// =====================================

function openSubject(subject) {

    window.location.href =
        "concept-map.html?subject=" +
        encodeURIComponent(subject);
}


// =====================================
// LOGIN / SIGNUP NAVIGATION
// =====================================

function log() {
    window.location.href = "login.html";
}

function sign() {
    window.location.href = "signup.html";
}

function login() {
    window.location.href = "login.html";
}

function signup() {
    window.location.href = "signup.html";
}


// =====================================
// LEARNING PATH
// =====================================

function openLearningPath(subject) {

    if (subject) {

        window.location.href =
            "learning-path.html?subject=" +
            encodeURIComponent(subject);

    } else {

        window.location.href =
            "learning-path.html";
    }
}


// =====================================
// PROGRESS
// =====================================

function openProgress() {

    window.location.href =
        "progress.html";
}


// =====================================
// RECOMMENDATION
// =====================================

function openRecommendation(subject) {

    if (subject) {

        window.location.href =
            "recommendation.html?subject=" +
            encodeURIComponent(subject);

    } else {

        window.location.href =
            "recommendation.html";
    }
}


// =====================================
// ABOUT
// =====================================

function openAbout() {

    window.location.href =
        "about.html";
}


// =====================================
// SUBJECTS
// =====================================

function goToSubjects() {

    window.location.href =
        "subjects.html";
}


// =====================================
// HOME
// =====================================

function goHome() {

    window.location.href =
        "index.html";
}


// =====================================
// USER FUNCTIONS
// =====================================

// Get all registered users

function getUsers() {

    const users =
        localStorage.getItem("conceptMapUsers");

    if (!users) {

        return [];
    }

    try {

        return JSON.parse(users);

    } catch (error) {

        return [];
    }
}


// Save all users

function saveUsers(users) {

    localStorage.setItem(
        "conceptMapUsers",
        JSON.stringify(users)
    );
}


// Get currently logged-in user

function getCurrentUser() {

    const email =
        localStorage.getItem("conceptMapCurrentUser");

    if (!email) {

        return null;
    }

    const users =
        getUsers();

    const user =
        users.find(
            function (u) {

                return u.email === email;

            }
        );

    return user || null;
}


// Check whether a user is logged in

function isLoggedIn() {

    return (
        localStorage.getItem("conceptMapLoggedIn")
        === "true"
    );
}


// =====================================
// USER-SPECIFIC PROGRESS
// =====================================

// Get current user's progress

function getUserProgress() {

    const user =
        getCurrentUser();

    if (!user) {

        return {};
    }

    return user.progress || {};
}


// Save current user's progress

function saveUserProgress(progress) {

    const email =
        localStorage.getItem("conceptMapCurrentUser");

    if (!email) {

        return;
    }

    const users =
        getUsers();

    const userIndex =
        users.findIndex(
            function (u) {

                return u.email === email;

            }
        );

    if (userIndex === -1) {

        return;
    }

    users[userIndex].progress =
        progress;

    saveUsers(users);
}


// Mark a concept as completed

function markConceptCompleted(
    subject,
    concept
) {

    const progress =
        getUserProgress();

    const key =
        subject + "_" + concept;

    progress[key] = "completed";

    saveUserProgress(progress);
}


// Check whether a concept is completed

function isConceptCompleted(
    subject,
    concept
) {

    const progress =
        getUserProgress();

    const key =
        subject + "_" + concept;

    return (
        progress[key] === "completed"
    );
}


// =====================================
// LOGOUT
// =====================================

function logout() {

    localStorage.removeItem(
        "conceptMapLoggedIn"
    );

    localStorage.removeItem(
        "conceptMapCurrentUser"
    );

    localStorage.removeItem(
        "conceptMapUserName"
    );

    window.location.href =
        "index.html";
}


// =====================================
// NAVBAR LOGIN STATE
// =====================================

function updateNavbar() {

    const navActions =
        document.querySelector(
            ".nav-actions"
        );

    if (!navActions) {

        return;
    }

    const loggedIn =
        isLoggedIn();

    const user =
        getCurrentUser();

    if (
        loggedIn &&
        user
    ) {

        navActions.innerHTML = `

            <span class="welcome-user">
                Hi, ${user.name}
            </span>

            <button
                class="logout-btn"
                onclick="logout()">

                Logout

            </button>

        `;

    } else {

        navActions.innerHTML = `

            <a
                href="login.html"
                class="login-btn">

                Login

            </a>

            <a
                href="signup.html"
                class="signup-btn">

                Sign Up

            </a>

        `;
    }
}


// =====================================
// RUN NAVBAR CHECK
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateNavbar();

    }
);