function Shape(x, y) {
    this.x = x;
    this.y = y;
}

Shape.prototype.move = function(x, y) {
    this.x += x;
    this.y += y;
};

function Rectangle(x, y, width, height) {
    this.width = width;
    this.height = height;
    Shape.call(this, x, y);
}

Rectangle.prototype = Object.create(Shape.prototype, {
 constructor :{
    value: Rectangle,
    writable: true,
    enumerable: false,
    configurable: true
 }
});

Rectangle.prototype.getArea = function() {
    return this.width * this.height;
};

Rectangle.prototype.getPerimeter = function() {
    return 2 * (this.width + this.height);
};

const rectangle = new Rectangle(5, 10, 50, 50);
 
rectangle.move(10, 20);

console.log(`rectangle.x: ${rectangle.x}, rectangle.y: ${rectangle.y}`); // rectangle.x: 15, rectangle.y: 30
