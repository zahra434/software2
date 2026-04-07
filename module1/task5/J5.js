let year = Number(prompt("Enter a year:"));

let result;

if (year % 4 === 0) {
    if (year % 100 === 0) {
        if (year % 400 === 0) {
            result = "Leap year";
        } else {
            result = "Not a leap year";
        }
    } else {
        result = "Leap year";
    }
} else {
    result = "Not a leap year";
}

document.getElementById("result").innerText = result;