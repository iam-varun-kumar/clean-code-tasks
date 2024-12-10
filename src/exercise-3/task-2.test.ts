import { describe, it, expect } from "vitest";
import { getFullName } from "./task-2";

describe("Tests related to the task-2", () => {
  
  it("should get full name with first name and last name", () => {
    const fullName = getFullName("Varun", "Martha");
    expect(fullName).toEqual("Varun Martha");
  });

  it("should get full name with first name", () => {
    const fullName = getFullName("Varun");
    expect(fullName).toEqual("Varun");
  });

  it('should get full name with only last name', () => {
    const fullName = getFullName(undefined, 'Martha');
    expect(fullName).toEqual('Martha');
  });

  it('should return Anonymous as a full Name if no firstname and lastname passed', () => {
    const fullName = getFullName();
    expect(fullName).toEqual('Anonymous');
  });
});
