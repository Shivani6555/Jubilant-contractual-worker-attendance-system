// ==========================
// Load Attendance Report
// ==========================

function loadReport() {

    const type = document.getElementById("reportType").value;
    const month = document.getElementById("month").value;
    const year = document.getElementById("year").value;

    if (type === "monthly" && (!month || !year)) {

        alert("Please select both month and year for monthly report.");
        return;

    }
     
    if (type === "yearly" && !year) {

        alert("Please select year for yearly report.");
        return;
    }

    fetch(`http://localhost:3000/attendance-report?type=${type}&month=${month}&year=${year}`)

    .then(response => response.json())

    .then(data => {

        let output = "";

        if (data.length === 0) {

            output = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No Attendance Record Found
                </td>
            </tr>`;
        }

        data.forEach(att => {

            output += `
            <tr>
                <td>${att.employee_id}</td>
                <td>${att.worker_name}</td>
                <td>${att.attendance_date}</td>
                <td>${att.punch_in}</td>
                <td>${att.punch_out || "-"}</td>
                <td>${att.status}</td>
            </tr>
            `;

        });

        document.getElementById("reportBody").innerHTML = output;

    })

    .catch(err => {

        console.log(err);
        alert(err);

    });

}

// ==========================
// Search Worker
// ==========================

document.getElementById("search").addEventListener("keyup", function () {

    let filter = this.value.toUpperCase();

    let rows = document.querySelectorAll("#reportBody tr");

    rows.forEach(row => {

        let name = row.cells[1].innerText.toUpperCase();

        if (name.indexOf(filter) > -1) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});

// ==========================
// Print Report
// ==========================

function printReport() {

    window.print();

}

// ==========================
// Page Load
// ==========================

//loadReport();