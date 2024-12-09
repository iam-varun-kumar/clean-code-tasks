import { IProduct } from "./interfaces";
import { Orders } from "./Orders";
import { describe, it, expect} from "vitest";
import Product from "./Product";

describe('Tests related to the totalCostFor method', () => {

    it('should throw an error with message No Products found', () => {
        expect(() => {new Orders([])}).toThrowError('No Products');
    });

    it('should give 1107.4 as output for the given orders', () => {
        const products: Product[] = [
            new Product({ 
                name: "Iphone", 
                quantity: 11, 
                price: 100 
            } as IProduct)
        ];
        const orders  = new Orders(products);
        expect(orders.totalCost()).toEqual(1107.4);
    });
    
});
