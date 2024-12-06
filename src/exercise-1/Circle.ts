const PI = 3.14;

export class Circle{

   radius: number

   constructor(radius: number) {
        if(radius <= 0) {
            throw new Error('Radius should not be negative');
        } 
        this.radius = radius;
   }

   area = () => {
        return PI * this.radius * this.radius
    }

    circumference = () => {
        const diameter = 2 * this.radius;
        return PI * diameter; 
    }

}