import { IUser } from "./interfaces"
import { Transaction } from "./Transaction"

class User{
    name: string
    email: string
    age: number
    password: string
    metadata: string | null
    _isAdmin: boolean
    type: string
    isActive: boolean
    hasPermissions: boolean

    constructor(user: IUser) {
        this.name = user.name
        this.email = user.email
        this.age = user.age
        this.password = user.password
        this.metadata = null
        this._isAdmin = false
        this.type = user.type
        this.isActive = user.isActive
        this.hasPermissions = user.hasPermissions
    }

    public set isAdmin(value: boolean) {
        this._isAdmin = value
    }

    public makeTransaction(transaction: Transaction){
        if(!transaction.valid() || transaction.amount < 0) {
            return 'INVALID_TRANSACTION';
        }
        const discountAmount = this.discount(transaction.amount)
        transaction.process(discountAmount);
    }

    public hasAccess() {
        if(!this.isActive || !this.isAdmin || !this.hasPermissions) {
            return false;
        }   
        return this.type === 'VIP';
    }

    private discount(amount: number) {
        let discount = 0;
        switch(this.type) {
            case 'VIP':
                discount = 20
                break;
            case 'Regular':
                discount = 10
                break;
            default :
                discount = 5
        }
        return amount * (1 - discount / 100);
    }
}

export default User;