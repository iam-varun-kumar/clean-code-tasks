import { describe, it, expect} from "vitest";
import { TUser } from "./interfaces";
import { User, totalSalaryOf } from "./task-1";

describe("Task-1",()=>{
    
    const users: User[]=[ 
        new User({ name: 'Alice', baseSalary: 50000, taxRate: 0.2, bonus: 5000 } as TUser),
        new User({ name: 'Bob', baseSalary: 60000, taxRate: 0.15, bonus: 4000 } as TUser),
        new User({ name: 'Charlie', baseSalary: 70000, taxRate: 0.1, bonus: 1000 } as TUser),
    ]
    
    it("should calculate the salary of all users",()=>{
        const result = totalSalaryOf(users);   
        expect(result).toBe(164000);
    });
})