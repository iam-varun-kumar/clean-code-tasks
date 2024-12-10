export class Transaction {
    amount: number
    
    constructor(amount: number) {
        this.amount = amount
    }

    public valid() {
        return true;
    }

    public process(amount: number) {
        return amount ? 'SUCCESS' : 'FAILURE';
    }

}