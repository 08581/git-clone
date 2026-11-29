const readline = require("readline-sync");

const amount = Number(readline.question("The amount invested: "));
const rate = Number(readline.question("Annual interest rate: "));
const years = Number(readline.question("years to project: "));

const monthlyRate = rate / 100 / 12;

console.log("");

for (let year = 1; year <= years; year++) {
    const value = Math.trunc(amount * (1 + monthlyRate) ** (year * 12) * 100) / 100;
    console.log(`Year ${year}: $${value}`);
}