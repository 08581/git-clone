    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
        this.getArea = function() {
        return this.width * this.height;
    }; 
    }

    const rect1 = new Rectangle(5, 3);
    const rect2 = new Rectangle(10, 2);
    const rect3 = new Rectangle(20, 5);

    console.log(rect1);
    console.log(rect2);
    console.log(rect3);
