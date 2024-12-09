import { IProduct } from "./interfaces";

class Product {

    private static DISCOUNT_THRESHOLD_QUANTITY = 10;
    private static DISCOUNT_RATE = 0.1;
    private static MAX_SHIPPING_FEE = 40;
    private static SHIPPING_DISCOUNT_RATE = 0.1;

    name: string
    quantity: number
    price: number

    constructor(product: IProduct) {
        this.name = product.name
        this.price = product.price
        this.quantity = product.quantity
    }

    public basePrice() {
        return this.quantity * this.price;
    }

    public discount() {
        
        const discount = Math.max(0, this.quantity - Product.DISCOUNT_THRESHOLD_QUANTITY) * this.price * Product.DISCOUNT_RATE;
        return discount;
    }

    public shipping(): number {

        const productShippingCost = Math.min(Product.MAX_SHIPPING_FEE, this.quantity * this.price * Product.SHIPPING_DISCOUNT_RATE);
        return productShippingCost;
    }
}

export default Product;