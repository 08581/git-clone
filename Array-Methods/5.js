const animals = ['dog', 'cat', 'bat', 'rat'];
//animals.splice(1, 1);
//console.log(animals);

//delete the element

animals.splice(2, 1, 'cow', 'sheep');

for (const animal of animals) {
console.log(animal);
};
//delete and add new element