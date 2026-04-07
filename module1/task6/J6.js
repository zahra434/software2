let answer = confirm("Should I calculate the square root?");

let resultText;

if (answer) {
    let number = Number(prompt("Enter a number:"));

    if (number < 0) {
        resultText = "Square root of a negative number is not defined";
    } else {
        let sqrt = Math.sqrt(number);
        resultText = "Square root is: " + sqrt;
    }

} else {
    resultText = "The square root is not calculated";
}

document.getElementById("result").innerText = resultText;