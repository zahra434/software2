let diceCount = Number(prompt("How many dice?"));
let targetSum = Number(prompt("Desired sum?"));

let simulations = 10000;
let success = 0;

for (let i = 0; i < simulations; i++) {

    let sum = 0;

    for (let j = 0; j < diceCount; j++) {
        let dice = Math.floor(Math.random() * 6) + 1;
        sum += dice;
    }

    if (sum === targetSum) {
        success++;
    }
}


let probability = (success / simulations) * 100;

document.getElementById("result").innerText =
    "Probability to get sum " + targetSum +
    " with " + diceCount +
    " dice is " + probability.toFixed(2) + "%";