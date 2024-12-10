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

    test('should compare two quantities with units and give true', () => {
        const quantityOne = new Quantity({value: 200, unit:'cm'} as IQuantity);
        const quantityTwo = new Quantity({value: 200, unit:'cm'} as IQuantity);

        const result = quantityOne.isSame(quantityTwo);
        expect(result).toBeTruthy();
    });

    test('should compare two quantities with units and give false', () => {
        const quantityOne = new Quantity({value: 200, unit:'cm'} as IQuantity);
        const quantityTwo = new Quantity({value: 300, unit:'cm'} as IQuantity);

        const result = quantityOne.isSame(quantityTwo);
        expect(result).toBeFalsy();
    });

    test('should compare two quantities with different units', () => {
        const quantityOne = new Quantity({value: 2, unit:'cm'} as IQuantity);
        const quantityTwo = new Quantity({value: 0.02, unit:'m'} as IQuantity);

        const result = quantityOne.isSame(quantityTwo);
        expect(result).toBeTruthy();
    });

    test('should add two quantities with different units', () => {
        const quantityOne = new Quantity({value: 20, unit:'cm'} as IQuantity);
        const quantityTwo = new Quantity({value: 0.02, unit:'m'} as IQuantity);

        const result = quantityOne.add(quantityTwo);
        expect(result.value).toBe(22);
        expect(result.unit).toBe('cm');
    });

    test('should check two weights whether they are same or different', () => {
        const quantityOne = new Quantity({value: 2, unit:'kg'} as IQuantity);
        const quantityTwo = new Quantity({value: 2000, unit:'g'} as IQuantity);

        const result = quantityOne.isSame(quantityTwo);
        expect(result).toBeTruthy();
    });

    test('should check two liquid quantities whether they are same or different', () => {
        const quantityOne = new Quantity({value: 2, unit:'ml'} as IQuantity);
        const quantityTwo = new Quantity({value: 0.002, unit:'L'} as IQuantity);

        const result = quantityOne.isSame(quantityTwo);
        expect(result).toBeTruthy();
    });

    test('should add two weights', () => {
        const quantityOne = new Quantity({value: 2, unit:'kg'} as IQuantity);
        const quantityTwo = new Quantity({value: 3000, unit:'g'} as IQuantity);

        const result = quantityOne.add(quantityTwo);
        expect(result.value).toBe(5);
        expect(result.unit).toBe('kg');
    });

    test('should add two liquid quantities', () => {
        const quantityOne = new Quantity({value: 2000, unit:'ml'} as IQuantity);
        const quantityTwo = new Quantity({value: 3000, unit:'ml'} as IQuantity);

        const result = quantityOne.add(quantityTwo);
        expect(result.value).toBe(5000);
        expect(result.unit).toBe('ml');
    });

    test('shoudl add n quantities and return the result', () => {
        const quantityOne = new Quantity({value: 2000, unit:'g'} as IQuantity);
        const quantityTwo = new Quantity({value: 3000, unit:'g'} as IQuantity);
        const quantityThree = new Quantity({value: 3, unit:'kg'} as IQuantity);

        const result = quantityOne.addMany([quantityTwo, quantityThree]);
        expect(result.value).toBe(8000);
        expect(result.unit).toBe('g');
    })
})