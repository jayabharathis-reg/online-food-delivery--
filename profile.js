const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser){
    alert("Please Login First");
    window.location.href="login.html";
}

const container = document.getElementById("profile-details");

container.innerHTML = `
    <p><strong>Email:</strong> ${currentUser.email}</p>
`;

function changePassword(){

    const newPassword = document.getElementById("newPassword").value;

    let user = JSON.parse(localStorage.getItem("user_" + currentUser.email));

    user.password = newPassword;

    localStorage.setItem("user_" + currentUser.email, JSON.stringify(user));

    alert("Password Updated Successfully!");
}
