import { describe, it, expect } from "vitest";
import { Customer } from "./customer";
import { Car, CarType } from "./car";
import { Rent } from "./rent";

describe("Test related to the customer", () => {

    it("should create a customer instance ", () => {
        const customer = new Customer("testUser");
        const rent = new Rent(new Car('honda', CarType.NEW), 6);
        customer.addRental(rent);

        let resultObject = 'Bill generated for customer testUser \n' +
            '\thonda\t9.5\n' +
            'Balance due: 9.5\n' +
            'You earned: 2 coins\n'

        expect(customer.generateStatement()).toEqual(resultObject);
    });

    it("should throw an error if customer name is empty ", () => {
        expect(() => {new Customer("")}).toThrow("Name should not be empty");
    });

    it("should return user name correctly ", () => {
        const customer = new Customer("testUser");
        const rent = new Rent(new Car('honda', CarType.REFURBISHED), 6);
        customer.addRental(rent);

        expect(customer.name).toEqual("testUser");
    });

    it("should create a customer instance and generate HTML statement ", () => {
        const customer = new Customer("testUser");
        const rent = new Rent(new Car('honda', CarType.NEW), 6);
        customer.addRental(rent);


        let resultObject = '<h1>Bill generated for customer testUser</h1><br>' +
            '<p>honda: 9.5</p><br>' +
            '<p>Balance due: 9.5</p>' +
            '<p>You earned: 2 coins</p>'

        expect(customer.generateHTMLStatement()).toEqual(resultObject);
    });

    it("should create a customer instance of REFURBISHED type and generate HTML statement ", () => {
        const customer = new Customer("testUser");
        const rent = new Rent(new Car('honda', CarType.REFURBISHED), 6);
        customer.addRental(rent);


        let resultObject = '<h1>Bill generated for customer testUser</h1><br>' +
            '<p>honda: 5</p><br>' +
            '<p>Balance due: 5</p>' +
            '<p>You earned: 2 coins</p>'

        expect(customer.generateHTMLStatement()).toEqual(resultObject);
    });

});