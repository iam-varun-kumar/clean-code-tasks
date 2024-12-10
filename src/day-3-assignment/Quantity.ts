import { IQuantity } from "./interfaces"

const lengths: {[key: string]: number} = {
    'm': 1,
    'cm': 0.01,
    'mm': 0.001
}

const weights: {[key: string]: number } = {
    'kg':1,
    'g':1000
}

const litres: {[key: string]: number } = {
    'L': 1,
    'ml': 1000
}

export class Quantity {
    value: number
    unit: string

    constructor(quantity: IQuantity) {
        this.value = quantity.value
        this.unit = quantity.unit
    }

    public isSame(quantity: Quantity) {
        if(this.unit.toLowerCase() === quantity.unit.toLowerCase()) {
            return this.value === quantity.value;
        }
        if(lengths[this.unit] && lengths[quantity.unit]) {
            const quantityAfterConversion = this.convertLength(quantity);
            return this.value === quantityAfterConversion.value
        }
        else if(weights[this.unit] && weights[quantity.unit]) {
            const quantityAfterConversion = this.convertWeight(quantity);
            return this.value == quantityAfterConversion.value
        } 
        else if(litres[this.unit] && litres[quantity.unit]) {
            const quantityAfterConversion = this.convertLitres(quantity);
            return this.value == quantityAfterConversion.value
        }
        return false;
    }

    public add(quantity: Quantity): Quantity {
        if(this.unit.toLowerCase() === quantity.unit.toLowerCase()) {
            return new Quantity({
                value: this.value + quantity.value,
                unit: this.unit
            });
        }
        let quantityAfterConversion: IQuantity = {
            value:0,
            unit:''
        }
        if(lengths[this.unit] && lengths[quantity.unit]) {
            quantityAfterConversion = this.convertLength(quantity);
        } else if(weights[this.unit] && weights[quantity.unit]) {
            quantityAfterConversion = this.convertWeight(quantity);
        } else if(litres[this.unit] && litres[quantity.unit]) {
            quantityAfterConversion = this.convertLitres(quantity);
        } else {
            throw Error('Invalid input')
        } 

        return new Quantity({
            value: this.value + quantityAfterConversion.value,
            unit: this.unit
        })
    }

    public addMany(quantities: Quantity[]) {
        let resultQuantity = new Quantity({
            value: this.value,
            unit: this.unit
        });
        for(const quantity of quantities) {
            resultQuantity = resultQuantity.add(quantity);
        }
        return resultQuantity;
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

    private convertWeight(quantity: Quantity) {
        if(this.unit === 'kg'){
            if(quantity.unit === 'g') {
                return new Quantity({value:0.001 * quantity.value, unit: 'kg'});
            }
        }
        else if(this.unit === 'g') {
            if(quantity.unit === 'kg') {
                return new Quantity({value:1000 * quantity.value, unit: 'g'});
            }
        }
        throw new Error('Cannot convert');
    }

    private convertLitres(quantity: Quantity) {
        if(this.unit === 'ml'){
            if(quantity.unit === 'L') {
                return new Quantity({value: 1000 * quantity.value, unit: 'ml'});
            }
        }
        else if(this.unit === 'L') {
            if(quantity.unit === 'ml') {
                return new Quantity({value:0.001 * quantity.value, unit: 'L'});
            }
        }
        throw new Error('Cannot convert');
    }
}