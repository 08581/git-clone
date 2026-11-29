const person = { 
    name: "jose",
    age: 23, 
};

person.city = "Medan";

function sayHello() {
    console.log("Hello!");
}

person.sayHello = sayHello;

console.log(person.sayHello);
