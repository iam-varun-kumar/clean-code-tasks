import { describe, expect, test } from "vitest";
import { Quantity } from "./Quantity";
import { IQuantity } from "./interfaces";

describe('Tests related to the Quantity', () => {
    
    test('should check given two lengths are equal or not and returns true', () => {
        const lengthOne = new Quantity({value: 100, unit:''} as IQuantity);
        const lengthTwo = new Quantity({value: 100, unit:''} as IQuantity);
        const result = lengthOne.isSame(lengthTwo);
        expect(result).toBeTruthy();
    });

    test('should check given two lengths are equal or not and returns false', () => {
        const lengthOne = new Quantity({value: 100, unit:''} as IQuantity);
        const lengthTwo = new Quantity({value: 200, unit:''} as IQuantity);
        const result = lengthOne.isSame(lengthTwo);
        expect(result).toBeFalsy();
    });

    test('should add two lengths and give new quantity object which holds the result', () => {
        const lengthOne = new Quantity({value: 100, unit:''} as IQuantity);
        const lengthTwo = new Quantity({value: 200, unit:''} as IQuantity);

        const result = lengthOne.add(lengthTwo);
        expect(result.value).toBe(300);
    }); 
})