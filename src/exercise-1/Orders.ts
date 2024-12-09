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
        let productCost = 0;
        productCost = product.basePrice() - product.discount() + product.shipping();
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