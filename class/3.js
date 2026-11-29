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
    configurable: true
 }
});

Rectangle.prototype.getArea = function() {
    return this.width * this.height;
};

Rectangle.prototype.getPerimeter = function() {
    return 2 * (this.width + this.height);
};

function Circle(x, y, radius) {
    Shape.call(this, x, y);
    this.radius = radius;
}

Circle.prototype = Object.create(Rectangle.prototype, {
    constructor: {
        value: Circle,
        writable: true,
        configurable: true
    }
});

Circle.prototype.getArea = function() {
    return Math.PI * this.radius ** 2;
};

Circle.prototype.getPerimeter = function() {
    return 2 * Math.PI * this.radius;
};

const rectangle = new Rectangle(5, 10, 50, 50);
const circle = new Circle(10, 20, 5); 

rectangle.move(10, 20);

circle.move(20, 5);
console.log(`circle x: ${circle.x}, y: ${circle.y}`); 