import { IQuantity } from "./interfaces"

export class Quantity {
    value: number
    unit: string

    constructor(quantity: IQuantity) {
        this.value = quantity.value
        this.unit = quantity.unit
    }

    public isSame(quantity: Quantity) {
        return this.value === quantity.value
    }

    public add(quantity: Quantity): Quantity {
        return new Quantity({
            value: this.value + quantity.value,
            unit: ''
        });
    }
}