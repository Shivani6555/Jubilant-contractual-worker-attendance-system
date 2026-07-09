function punchIn(){

let empId=document.getElementById("empId").value;
let name=document.getElementById("workerName").value;
let date=document.getElementById("date").value;
let inTime=document.getElementById("punchIn").value;

if(empId==""||name==""||date==""||inTime==""){
alert("Please fill all fields.");
return;
}

let table=document.getElementById("attendanceTable");

let row=table.insertRow();

row.insertCell(0).innerHTML=empId;
row.insertCell(1).innerHTML=name;
row.insertCell(2).innerHTML=date;
row.insertCell(3).innerHTML=inTime;
row.insertCell(4).innerHTML="-";
row.insertCell(5).innerHTML="Present";
}

function punchOut(){

let outTime=document.getElementById("punchOut").value;

if(outTime==""){
alert("Enter Punch Out Time");
return;
}

let table=document.getElementById("attendanceTable");

let lastRow=table.rows[table.rows.length-1];

if(lastRow){
lastRow.cells[4].innerHTML=outTime;
alert("Punch Out Successful");
}
}