export class Shape {
    constructor(name) {
        if (new.target === Shape) throw new Error("Shape is abstract");
        this.name = name;
    }
    area() { throw new Error("Must implement area()"); }
    perimeter() { throw new Error("Must implement perimeter()"); }
}

export class Circle extends Shape {
    constructor(radius) {
        super("Circle");
        this.radius = radius;
    }
    area() { return Math.PI * this.radius ** 2; }
    perimeter() { return 2 * Math.PI * this.radius; }
}

export class Rectangle extends Shape {
    constructor(width, height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    area() { return this.width * this.height; }
    perimeter() { return 2 * (this.width + this.height); }
}

export class Triangle extends Shape {
    constructor(a, b, c) {
        super("Triangle");
        this.a = a; this.b = b; this.c = c;
    }
    perimeter() { return this.a + this.b + this.c; }
    area() {
        const s = this.perimeter() / 2;
        return Math.sqrt(Math.max(0, s * (s - this.a) * (s - this.b) * (s - this.c)));
    }
}
