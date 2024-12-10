import { TUser } from "./interfaces";

export class User {
    name: string
    baseSalary : number
    tax: number
    bonus: number

    constructor(user: TUser) {
      this.baseSalary = user.baseSalary
      this.tax = user.taxRate
      this.bonus = user.bonus
      this.name = user.name
    }

    public get salary() {
      return this.baseSalary - this.baseSalary * this.tax + this.bonus; 
    }
}

export const totalSalaryOf = (users: User[]): number => {
    let totalUsersSalary = 0
    users.forEach((user) => {
        totalUsersSalary += user.salary;
    });
    return totalUsersSalary;
};
