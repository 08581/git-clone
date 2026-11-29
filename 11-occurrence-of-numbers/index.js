const readline = require("readline-sync");

function parseIntegers(str) {
 const strs = str.split(" ");
 const integers = [];

 for (let i = 0; i < strs.length; i++) {
    const integer = +strs[i];
    integers.push(integer);
 }

 return integers;
}

const occurences = buildOccurrences([1, 1, 3, 5, 3, 2]);



function buildOccurrences(values) {
 const occurences = {};

 for (let i = 0; i < values.length; i++) {
  const value = values[i];

if (value in occurences) {
  occurences[value]++;  
} else {
 occurences[value] = 1; 
}
}

return occurences;
}

const integers = parseIntegers(readline.question("Enter the integers between 1 and 100: "))
const occurrences = buildOccurrences(integers);

for (const integer in occurrences) {
  const occurence = occurrences[integer];  

if (occurence === 1) {
    console.log(`${integer} occurs ${occurence} time`);
} else {
    console.log(`${integer} occurs ${occurence} times`);
}
}

// Enter the integers between 1 and 100: 2 5 6 5 4 3 23 43 2
// 2 occurs 2 times
// 3 occurs 1 time
// 4 occurs 1 time
// 5 occurs 2 times
// 6 occurs 1 time
// 23 occurs 1 time