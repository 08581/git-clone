let rectangle = { width : 5, height : 3};
let copiedRectangle = rectangle;

copiedRectangle.width = 10;

console.log(copiedRectangle.width);
console.log(rectangle.width);