function Circle(radius) {
  this.radius = radius;
}
Circle.prototype.getArea = function() {
    return 3.14 * this.radius ** 2;
};
const circle = new Circle(5);
circle.getArea(); // 78.5

console.log(circle.getArea());