import { IProduct } from "./interfaces";

export class Orders {

    private static DISCOUNT_THRESHOLD_QUANTITY = 10;
    private static DISCOUNT_RATE = 0.1;
    private static MAX_SHIPPING_FEE = 40;
    private static SHIPPING_DISCOUNT_RATE = 0.1;
    private static HIGH_ORDER_THRESHOLD = 1000;
    private static HIGH_ORDER_DISCOUNT_RATE = 0.02;

    private _products : IProduct[];
    private _currentProduct!: IProduct;

    constructor(products: IProduct[]) {
        if(products.length === 0) {
            throw new Error('No Products');
        }
        this._products = products;
    }
    set currentProduct(product: IProduct) {
        this._currentProduct = product;
    }

    private basePrice() {
        return this._currentProduct.quantity * this._currentProduct.price;
    }
    
    private discount() {
        
        const discount = Math.max(0, this._currentProduct.quantity - Orders.DISCOUNT_THRESHOLD_QUANTITY) * this._currentProduct.price * Orders.DISCOUNT_RATE;
        return discount;
    }

    private shipping(): number {

        const productShippingCost = Math.min(Orders.MAX_SHIPPING_FEE, this._currentProduct.quantity * this._currentProduct.price * Orders.SHIPPING_DISCOUNT_RATE);
        return productShippingCost;
    }

    private costFor(product: IProduct): number {
        let productCost = 0;
        this._currentProduct = product;
        productCost = this.basePrice() - this.discount() + this.shipping();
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