// Auto Generate Employee ID
function generateEmployeeId() {
    let random = Math.floor(Math.random() * 9000) + 1000;
    document.getElementById("employee_id").value = "EMP" + random;
}

// Generate ID when page loads
generateEmployeeId();

// Form Submit
document.getElementById("workerForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        employee_id: document.getElementById("employee_id").value,
        worker_name: document.getElementById("worker_name").value,
        father_name: document.getElementById("father_name").value,
        phone: document.getElementById("phone").value,
        aadhar: document.getElementById("aadhaar").value,
        designation: document.getElementById("designation").value,
        department: document.getElementById("department").value,
        site_name: document.getElementById("site_name").value,
        joining_date: document.getElementById("joining_date").value,
        photo: document.getElementById("photo").value
    };

    try {
        const response = await fetch("http://localhost:3000/add-worker", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.text();
        alert(result);

        document.getElementById("workerForm").reset();
        generateEmployeeId();

    } catch (error) {
        console.error(error);
        alert("Error! Worker data save nahi hua.");
    }
});