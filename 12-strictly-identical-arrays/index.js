const readline = require("readline-sync");

function parseNumbers(str) {
    const strs = str.split(' ');
    const numbers =[];

    
for (let i = 0; i < strs.length; i++) {
    const number = +strs[i];
    numbers.push(number);
}
    return numbers;
}

 function equals(arr1, arr2) {
    if (arr1.length !== arr2.length) {
        return false;
}
                                                // lebih bagus secara perfoma
 for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
        return false;
   }
}    

    return true;
// {
   // function equals(arr1, arr2) {              // kurang bagus perfoma   
    //    return String(arr1) === String(arr2);

}

const list1 = parseNumbers(readline.question("Enter list1: "));
const list2 = parseNumbers(readline.question("Enter list2: "));

if (equals(list1, list2)) {
    console.log('Two lists are strictly identical')
} else {
    console.log('Two lists are not strictly identical');
}


 // Enter list1: 5 2 5 6 1 6
 // Enter list2: 5 2 5 6 1 6
 // Two lists are strictly identical
