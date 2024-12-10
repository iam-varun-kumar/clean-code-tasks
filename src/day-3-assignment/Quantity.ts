import { IQuantity } from "./interfaces"

const lengths: {[key: string]: number} = {
    'cm': 0.01,
    'm': 1,
    'mm': 0.001
}
export class Quantity {
    value: number
    unit: string

    constructor(quantity: IQuantity) {
        this.value = quantity.value
        this.unit = quantity.unit
    }

    private convertLength(quantity: Quantity) {
        if(this.unit === 'cm'){
            if(quantity.unit === 'm') {
                return new Quantity({value:100 * quantity.value, unit: 'cm'});
            }
        }
        else if(this.unit === 'm') {
            if(quantity.unit === 'cm') {
                return new Quantity({value:0.01 * quantity.value, unit: 'm'});
            }
        }
        throw new Error('Cannot convert');
    }

    public isSame(quantity: Quantity) {
        if(this.unit.toLowerCase() === quantity.unit.toLowerCase()) {
            return this.value === quantity.value;
        }
        if(lengths[this.unit] && lengths[quantity.unit]) {
            const quantityAfterConversion = this.convertLength(quantity);
            return this.value === quantityAfterConversion.value
        }
    }

    public add(quantity: Quantity): Quantity {
        if(lengths[this.unit] && lengths[quantity.unit]) {
            const quantityAfterConversion = this.convertLength(quantity);
            return new Quantity({
                value: this.value + quantityAfterConversion.value,
                unit: this.unit
            })
        }

        return new Quantity({
            value: this.value + quantity.value,
            unit: this.unit
        });
    }
}