import Product from "./Product";

export class Orders {

    private static HIGH_ORDER_THRESHOLD = 1000;
    private static HIGH_ORDER_DISCOUNT_RATE = 0.02;

    private _products : Product[];

    constructor(products: Product[]) {
        if(products.length === 0) {
            throw new Error('No Products');
        }
        this._products = products;
    }

    private costFor(product: Product): number {
        return product.basePrice() - product.discount() + product.shipping();
    }

    public totalCost(): number {
        let orderCost = 0;
        for (const product of this._products) {
            orderCost += this.costFor(product);
        }
        if(orderCost > Orders.HIGH_ORDER_THRESHOLD) {
            orderCost -= orderCost * Orders.HIGH_ORDER_DISCOUNT_RATE;
        }
        return orderCost;
    }
}