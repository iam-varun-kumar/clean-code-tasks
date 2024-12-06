import { IProduct } from "./interfaces";

export class Orders {

    private static DISCOUNT_THRESHOLD_QUANTITY = 10;
    private static DISCOUNT_RATE = 0.1;
    private static MAX_SHIPPING_FEE = 40;
    private static SHIPPING_DISCOUNT_RATE = 0.1;
    private static HIGH_ORDER_THRESHOLD = 1000;
    private static HIGH_ORDER_DISCOUNT_RATE = 0.02;

    private _products : IProduct[];

    constructor(products: IProduct[]) {
        if(products.length === 0) {
            throw new Error('No Products');
        }
        this._products = products;
    }

    private basePrice(quantity: number, price: number) {
        return quantity * price;
    }
    
    private discount(quantity: number, price: number) {
        
        const discount = Math.max(0, quantity - Orders.DISCOUNT_THRESHOLD_QUANTITY) * price * Orders.DISCOUNT_RATE;
        return discount;
    }

    private shipping(quantity: number, price: number): number {

        const productShippingCost = Math.min(Orders.MAX_SHIPPING_FEE, quantity * price * Orders.SHIPPING_DISCOUNT_RATE);
        return productShippingCost;
    }

    private costFor(product: IProduct): number {
        let productCost = 0;
        productCost = this.basePrice(product.quantity, product.price) - this.discount(product.quantity, product.price) + this.shipping(product.quantity, product.price);
        return productCost;
    }

    public totalCost(): number {
        let totalOrdersCost = 0;

        for (const product of this._products) {
            let productCost = this.costFor(product); 
            totalOrdersCost += productCost;
        }
        if(totalOrdersCost > Orders.HIGH_ORDER_THRESHOLD) {
            totalOrdersCost -= totalOrdersCost * Orders.HIGH_ORDER_DISCOUNT_RATE;
        }

        return totalOrdersCost;
    }
}