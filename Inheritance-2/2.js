const rectangle = {
  width: 4,
  height: 15,
    getArea() {
        return this.width * this.height;
    },
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
};

console.log (rectangle.getArea.bind(rectangle)()); // 60
