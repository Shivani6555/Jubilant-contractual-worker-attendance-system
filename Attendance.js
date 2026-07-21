function punchIn() {

    const employeeId = document.getElementById("employee_id").value;
    const workerName = document.getElementById("worker_name").value;
    const date = document.getElementById("date").value;
    const punchIn = document.getElementById("punch_in").value;

    fetch("http://localhost:3000/punch-in", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            employee_id: employeeId,
            worker_name: workerName,
            attendance_date: date,
            punch_in: punchIn
        })
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        loadAttendance();
    });
}

function punchOut() {

    const employeeId = document.getElementById("employee_id").value;
    const date = document.getElementById("date").value;
    const punchOut = document.getElementById("punch_out").value;

    fetch("http://localhost:3000/punch-out", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            employee_id: employeeId,
            attendance_date: date,
            punch_out: punchOut,
        })
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        loadAttendance();
    })
};
// Load Attendance
function loadAttendance() {

    fetch("http://localhost:3000/attendance")
    .then(res => res.json())
    .then(data => {

        let output = "";

        data.forEach(att => {

            output += `
            <tr>
                <td>${att.employee_id}</td>
                <td>${att.worker_name}</td>
                <td>${att.attendance_date}</td>
                <td>${att.punch_in}</td>
                <td>${att.punch_out || ""}</td>
                <td>${att.status}</td>
            </tr>
            `;

        });

        document.getElementById("attendanceTable").innerHTML = output;

    });

}

// Page Load Hone Par Attendance Show Kare
loadAttendance();
