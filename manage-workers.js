// ==========================
// Load Workers
// ==========================

function loadWorkers() {

    fetch("http://localhost:3000/workers")
    .then(response => response.json())
    .then(data => {

        let output = "";

        data.forEach(worker => {

            output += `
            <tr>
                <td>${worker.employee_id}</td>
                <td>${worker.worker_name}</td>
                <td>${worker.status ||"Present"}</td>
                <td>${worker.working_hours ||0}Hr</td>
                <td>
                    <button class="edit-btn" onclick="editWorker(${worker.id})">Edit</button>

                    <button class="delete-btn" onclick="deleteWorker(${worker.id})">Delete</button>
                </td>
            </tr>
            `;

        });

        document.getElementById("manageWorkerBody").innerHTML = output;

    })

    .catch(err => {

        console.log(err);
        alert("Unable to Load Workers");

    });

}


// ==========================
// Search Worker
// ==========================

document.getElementById("search").addEventListener("keyup", function () {

    let filter = this.value.toUpperCase();

    let rows = document.querySelectorAll("#manageWorkerBody tr");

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
// Delete Worker
// ==========================

function deleteWorker(id) {

    if(confirm("Are you sure you want to delete this worker?")){

        fetch(`http://localhost:3000/delete-worker/${id}`,{

            method:"DELETE"

        })

        .then(res=>res.text())

        .then(msg=>{

            alert(msg);

            loadWorkers();

        })

        .catch(err=>{

            console.log(err);

        });

    }

}


// ==========================
// Edit Worker
// ==========================

function editWorker(id){

    const worker_name=prompt("Enter Worker Name");

    if(worker_name==null) return;

    const phone=prompt("Enter Phone Number");

    if(phone==null) return;

    const designation=prompt("Enter Designation");

    if(designation==null) return;

    const department=prompt("Enter Department");

    if(department==null) return;

    fetch(`http://localhost:3000/update-worker/${id}`,{

        method:"PUT",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            worker_name,
            phone,
            designation,
            department

        })

    })

    .then(res=>res.text())

    .then(msg=>{

        alert(msg);

        loadWorkers();

    })

    .catch(err=>{

        console.log(err);

    });

}


// ==========================
// Page Load
// ==========================

loadWorkers();