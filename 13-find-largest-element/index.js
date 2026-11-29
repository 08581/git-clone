const readline = require("readline-sync")

function parseNumbers(str) {
    const strs = str.split(' ');
    const numbers =[];

    
for (let i = 0; i < strs.length; i++) {
    const number = +strs[i];
    numbers.push(number);
}
    return numbers;
}

const numbers = parseNumbers(readline.question('Enter the number of rows and columns in the array:' ))
const rows = numbers[0];
const columns = numbers[1];


// const table = [
//    [23.5, 35, 2, 10],
//    [4.5, 3, 45, 3.5],
//    [35, 44, 5.5, 9.6],
//];

