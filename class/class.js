class Shape {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    move(x, y) {
        this.x += x;
        this.y += y;
    }
}

class Rectangle extends Shape {
    constructor(x, y, width, height) {
        super(x, y);
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

class Circle extends Shape {
    constructor(x, y, radius) {
        super(x, y);
        this.radius = radius;
    }

    getArea() {
        return Math.PI * this.radius ** 2;
    }

    getPerimeter() {
        return 2 * Math.PI * this.radius;
    }
}

const rectangle = new Rectangle(5, 10, 50, 50);
const circle = new Circle(10, 20, 5);

rectangle.move(10, 20);
circle.move(20, 5);

console.log(`rectangle.x: ${rectangle.x}, rectangle.y: ${rectangle.y}`);
console.log(`x: ${circle.x}, y: ${circle.y}`);