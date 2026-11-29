function Circle(radius) {
  this.radius = radius;
}

Circle.prototype.getArea = function() {
    return 3.14 * this.radius * this. radius;
}
const circle = new Circle(3);

console.log(circle.getArea());