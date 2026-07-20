function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "Shivani" && password === "12345") {

        alert("Login Successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Username or Password");

    }

}