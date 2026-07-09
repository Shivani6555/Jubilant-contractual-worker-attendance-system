// Auto Generate Employee ID

let random = Math.floor(Math.random()*9000)+1000;

document.getElementById("empid").value = "EMP" + random;

// Save Button

document.getElementById("workerForm").addEventListener("submit",function(e){

e.preventDefault();

alert("Worker Added Successfully!");

this.reset();

document.getElementById("empid").value="EMP"+(Math.floor(Math.random()*9000)+1000);

});