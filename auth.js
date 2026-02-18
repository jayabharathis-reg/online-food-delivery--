function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please fill all fields!");
        return;
    }

    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user_" + email, JSON.stringify(user));

    alert("Registered Successfully!");
    window.location.href = "login.html";
}

function login() {
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("user_" + email));

    if (user && user.password === password) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        alert("Login Successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid Credentials");
    }
}

function checkUser(){
    const email = document.getElementById("email").value.trim().toLowerCase();
    const user = JSON.parse(localStorage.getItem("user_" + email));

    if(user){
        document.getElementById("reset-section").style.display = "block";
    } else {
        alert("Email not found!");
    }
}

function resetPassword(){
    const email = document.getElementById("email").value.trim().toLowerCase();
    const newPassword = document.getElementById("newPassword").value;

    if(!newPassword){
        alert("Enter new password!");
        return;
    }

    let user = JSON.parse(localStorage.getItem("user_" + email));

    user.password = newPassword;

    localStorage.setItem("user_" + email, JSON.stringify(user));

    alert("Password Reset Successful!");
    window.location.href = "login.html";
}
function logout(){
    localStorage.removeItem("currentUser");
    alert("Logged Out Successfully!");
    window.location.href = "login.html";
}
