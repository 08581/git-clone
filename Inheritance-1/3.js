function Rectangle(width, height) {
    this.width = width;
    this.height = height;
}

Rectangle.prototype.getArea = function() {
    return this.width * this.height;
};
Rectangle.prototype.getPerimeter = function() {
    return 2 * (this.width + this.height);
};
const rectangle = new Rectangle(4, 15);
console.log(rectangle.getPerimeter()); // 38