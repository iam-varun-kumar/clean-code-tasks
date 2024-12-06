import { Car, CarType } from "./car";

export class Rent {
  private _car: Car;
  private _days: number;
  private _coins!: number;

  constructor(car: Car, days: number) {
    this._car = car;
    this._days = days;
  }

  public get car(): Car {
    return this._car;
  }
  public get days(): number {
    return this._days;
  }

  public get coins() {
    this._coins = 1;
    if(this._days > 5) {
      this._coins += 2
    }
    return this._coins;
  }


  public amount() {

    let amount= 0;

    switch (this.car.type) {
      case CarType.NEW:
        amount += 10;
        if (this.days > 5) {
          amount = amount - amount * 0.05;
        }
        break;
      case CarType.REFURBISHED:
        amount += 5;
        break;
    }
    return amount;
  }

}
