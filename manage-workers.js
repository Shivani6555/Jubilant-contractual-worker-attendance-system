// Search Worker

document.getElementById("search").addEventListener("keyup", function(){

let filter = this.value.toUpperCase();

let rows = document.querySelectorAll("#workerTable tr");

rows.forEach(function(row){

let name = row.cells[1].textContent.toUpperCase();

if(name.indexOf(filter) > -1){

row.style.display="";

}else{

row.style.display="none";

}

});

});

// Delete Worker

document.querySelectorAll(".delete").forEach(function(button){

button.addEventListener("click",function(){

if(confirm("Are you sure you want to delete this worker?")){

this.parentElement.parentElement.remove();

}

});

});

// Edit Worker

document.querySelectorAll(".edit").forEach(function(button){

button.addEventListener("click",function(){

alert("Edit feature will be connected with database in next step.");

});

});