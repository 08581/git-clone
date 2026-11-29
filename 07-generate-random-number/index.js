const readline = require("readline-sync");

function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let min = +readline.question("Enter minimum number: ");
let max = +readline.question("Enter maximum number: ");

let randomNumber = generateRandomNumber(min, max);

console.log("Random number between " + min + " and " + max + ": " + randomNumber);
