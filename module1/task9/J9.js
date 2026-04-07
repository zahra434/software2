let number = Number(prompt("Enter a number:"));

let isPrime = true;

if (number < 2) {
    isPrime = false;
} else {
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    document.getElementById("result").innerText =
        number + " is a prime number";
} else {
    document.getElementById("result").innerText =
        number + " is not a prime number";
}