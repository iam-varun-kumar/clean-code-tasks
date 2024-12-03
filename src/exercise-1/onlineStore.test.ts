import { IProduct } from "./interfaces";
import { totalCostFor } from "./onlineStore";
import { describe, it, expect, vitest } from "vitest";

describe('Tests related to the totalCostFor method', () => {

    it('should throw an error with message NO Products found', () => {
        vitest.spyOn(console, 'error').mockImplementation(() => {});
        totalCostFor([]);
        expect(console.error).toHaveBeenCalledTimes(1);
    });

    it('should give 120 as output for the given input data', () => {
        const data: IProduct[] = [
            { 
                name: "Book", 
                quantity: 11, 
                price: 10 
            }
        ];

        const result = totalCostFor(data);
        expect(result).toBe(120);
    });
    
});
