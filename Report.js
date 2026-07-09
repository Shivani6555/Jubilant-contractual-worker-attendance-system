// Search Worker

document.getElementById("search").addEventListener("keyup", function(){

let filter=this.value.toUpperCase();

let rows=document.querySelectorAll("#reportTable tbody tr");

rows.forEach(function(row){

let name=row.cells[1].textContent.toUpperCase();

if(name.indexOf(filter)>-1){

row.style.display="";

}else{

row.style.display="none";

}

});

});

// Print Report

function printReport(){

window.print();

}