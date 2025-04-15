function googleLogin() {
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider)
        .then(result => {
            const user = result.user;
            console.log("Signed in as:", user.email);
            window.location.href = "index.html";
        })
        .catch(error => {
            console.error("Login error:");
            console.error("Code:", error.code);
            console.error("Message:", error.message);
            console.error("Full Error Object:", error);
            alert("Failed to log in. Check console.");
        });
}
