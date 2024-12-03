import { IProduct } from "./interfaces";

const products: IProduct[] = [ 
    { 
        name: "Book", 
        quantity: 11, 
        price: 10 
    }, 
    { 
        name: "Pen", 
        quantity: 5, 
        price: 5 
    }  
];


export function totalCostFor(products: IProduct[]): number | void {

    try{
        let totalCost = 0;

        const DISCOUNT_THRESHOLD_QUANTITY = 10;
        const DISCOUNT_RATE = 0.1;
        const MAX_SHIPPING_FEE = 40;
        const SHIPPING_DISCOUNT_RATE = 0.1;
        const HIGH_ORDER_THRESHOLD = 1000
        const HIGH_ORDER_DISCOUNT_RATE = 0.02


        if(products.length === 0) {
            throw new Error('No products found');
        }
        for (let i = 0; i < products.length; i++) {

            const basePrice =  products[i].quantity * products[i].price;

            const discount = Math.max(0, products[i].quantity - DISCOUNT_THRESHOLD_QUANTITY) * products[i].price * DISCOUNT_RATE;

            const shipping = Math.min(MAX_SHIPPING_FEE, products[i].quantity * products[i].price * SHIPPING_DISCOUNT_RATE);
    
            let productCost = basePrice - discount + shipping;
            
            totalCost += productCost;
        }

        if(totalCost > HIGH_ORDER_THRESHOLD) {
            totalCost -= totalCost * HIGH_ORDER_DISCOUNT_RATE;
        }
        return totalCost;

    } catch(err: any){

        console.error(err);
    }
}

totalCostFor(products);