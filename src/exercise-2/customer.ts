import { Email } from "./email";
import { Rent } from "./rent";

export class Customer {
  private _name: string;
  private _rentals: Rent[] = [];
  private _coins = 0;

  constructor(name: string) {
    try {
      if (name === "") {
        throw new Error("Name should not be empty");
      }
      this._name = name;
    } catch (error) {
      throw new Error(`${error}`);
    }

  }

  public get name() {
    return this._name;
  }

  public addRental(rent: Rent) {
    this._rentals.push(rent);
  }

  private sendEmail(result: string) {
    Email.sendEmail(result);
  }

  private totalRentalAmount() {
    let totalAmount = 0;
    for (const rental of this._rentals) {
      totalAmount += rental.rentalAmount();
    }
    return totalAmount;
  }

  private get coins() {
    const FIVE = 5;
    for (const rental of this._rentals) {
      this._coins += 1;
      if (rental.days > FIVE) {
        this._coins += 2;
      }
    }
    return this._coins;
  }

  public generateHTMLStatement() {

    let result = `<h1>Bill generated for customer ${this._name}</h1><br>`;

    for (const rental of this._rentals) {
      result += `<p>${rental.car.name}: ${rental.rentalAmount()}</p><br>`;
    }

    result += `<p>Balance due: ${this.totalRentalAmount()}</p>`;
    result += `<p>You earned: ${this.coins} coins</p>`;

    this.sendEmail(result);

    return (result);
  }

  public generateStatement() {

    let result = "Bill generated for customer " + this._name + " \n";

    for (const rental of this._rentals) {
      result += "\t" + rental.car.name + "\t" + rental.rentalAmount() + "\n";
    }

    result += `Balance due: ${this.totalRentalAmount()}\n`;
    result += `You earned: ${this.coins} coins\n`;
    this.sendEmail(result);
    return (result);
  }
}
