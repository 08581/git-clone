const person = {
  name: 'John',
  age: 30,
  city: 'New York',
};

const descriptor = Object.getOwnPropertyDescriptor(person, 'age');

console.log(descriptor);