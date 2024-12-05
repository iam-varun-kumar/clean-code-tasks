import { describe, it, expect } from "vitest";
import { Circle } from "./Circle";

describe('Tests related to the Circle class methods', () => {

    it(("Should throw and error if radius is invalid"), () => {

        expect(()=> {new Circle(-10)}).toThrow("Radius should not be negative");
     });

    it(("Should return area of a circle"), () => {

        expect(new Circle(4).area()).toBe(50.24);
    });

    it(("Should return circumference of a circle"), () => {

        expect( new Circle(4).circumference()).toBe(25.12);
    });

});