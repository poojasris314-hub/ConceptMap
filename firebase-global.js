// =====================================
// CONCEPTMAP - GLOBAL FIREBASE AUTH
// =====================================

import {

    auth,
    firebaseReady,
    onAuthStateChanged,
    signOut

} from "./firebase-config.js";


// Firebase user status

window.conceptMapFirebaseUser = undefined;


// Wait for Firebase initialization

await firebaseReady;


// =====================================
// CHECK LOGIN STATUS
// =====================================

onAuthStateChanged(auth, function(user) {

    window.conceptMapFirebaseUser = user;


    if (user) {

        // Save temporary navbar compatibility details

        localStorage.setItem(
            "conceptMapLoggedIn",
            "true"
        );

        localStorage.setItem(
            "conceptMapCurrentUser",
            user.email
        );

        localStorage.setItem(
            "conceptMapUserName",
            user.displayName || user.email
        );

    }

    else {

        localStorage.removeItem(
            "conceptMapLoggedIn"
        );

        localStorage.removeItem(
            "conceptMapCurrentUser"
        );

        localStorage.removeItem(
            "conceptMapUserName"
        );

        localStorage.removeItem(
            "conceptMapProgress"
        );

    }


    // Update navbar

    window.dispatchEvent(
        new Event("conceptmap-auth-changed")
    );

});


// =====================================
// FIREBASE LOGOUT
// =====================================

window.conceptMapFirebaseLogout = async function() {

    await signOut(auth);

    localStorage.removeItem("conceptMapLoggedIn");

    localStorage.removeItem("conceptMapCurrentUser");

    localStorage.removeItem("conceptMapUserName");

    localStorage.removeItem("conceptMapProgress");

    window.location.href = "index.html";

};