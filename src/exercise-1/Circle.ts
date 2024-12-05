const PI = 3.14;

export class Circle{

   radius: number

   constructor(radius: number) {
        try{
            if(radius <= 0) {
                throw new Error('Radius should not be negative');
            } 
            this.radius = radius;
        } catch(err) {
            throw new Error(`${err}`);
        }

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
