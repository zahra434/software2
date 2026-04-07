let start = Number(prompt("Enter start year:"));
let end = Number(prompt("Enter end year:"));

let list = "";

for (let year = start; year <= end; year++) {

    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        list += "<li>" + year + "</li>";
    }
}

document.getElementById("result").innerHTML = list;