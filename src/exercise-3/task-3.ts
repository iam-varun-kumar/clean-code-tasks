import { TCart } from "./interfaces";

export function totalCostFor(cart: TCart[]) {
  let totalCartAmount = 0;
  for(const cartItem of cart) {
    totalCartAmount += costFor(cartItem);
  }
  return totalCartAmount;
}

function costFor(cartItem: TCart) {
    const SHIPPING_FEE = 5.0;
    const TAX_RATE = 0.08;
    const discount = cartItem.price - cartItem.discount * cartItem.price;
    return discount + discount * TAX_RATE + SHIPPING_FEE;
}

