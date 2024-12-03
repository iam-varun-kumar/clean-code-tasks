const PI = 3.14;

class Circle{

   radius: number

   constructor(radius: number) {
        this.radius = radius
   }

   area = () => {
        return PI * this.radius * this.radius
    }

    circumference = () => {
        const diameter = 2 * this.radius;
        return PI * diameter; 
    }

}

const circle = new Circle(4);
circle.area();
circle.circumference();
