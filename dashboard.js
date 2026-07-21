// ===========================
// Live Date & Time
// ===========================

function updateClock() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("date").innerHTML =
        now.toLocaleDateString("en-IN", options);

    document.getElementById("time").innerHTML =
        now.toLocaleTimeString();

}

setInterval(updateClock, 1000);
updateClock();


// ===========================
// Animated Counter
// ===========================

function counter(id, start, end, speed) {

    let obj = document.getElementById(id);

    let current = start;

    let timer = setInterval(() => {

        current++;

        obj.innerHTML = current;

        if (current >= end) {

            clearInterval(timer);

        }

    }, speed);

}

counter("totalWorkers", 0, 120, 20);
counter("presentWorkers", 0, 95, 25);
counter("absentWorkers", 0, 25, 40);


// ===========================
// Attendance Percentage
// ===========================

document.getElementById("attendancePercent").innerHTML = "79%";


// ===========================
// Welcome Message
// ===========================

let hour = new Date().getHours();

let msg = "";

if (hour < 12) {

    msg = "Good Morning ☀️";

}
else if (hour < 17) {

    msg = "Good Afternoon 🌤";

}
else {

    msg = "Good Evening 🌙";

}

document.getElementById("welcomeMsg").innerHTML = msg;

function logout() {

    let confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        alert("Logged Out Successfully!");
        window.location.href = "index.html";
    }

}

function openLogout(){

    document.getElementById("logoutModal").style.display="flex";

}

function closeLogout(){

    document.getElementById("logoutModal").style.display="none";

}

function confirmLogout(){

    alert("Logged Out Successfully!");

    window.location.href="index.html";

}