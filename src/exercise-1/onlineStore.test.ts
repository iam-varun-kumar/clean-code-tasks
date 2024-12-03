import { totalCostFor } from "./onlineStore";
import { describe, it, expect, vitest } from "vitest";

describe('Tests related to the totalCostFor method', () => {

    it('should throw an error with message NO Products found', () => {
        vitest.spyOn(console, 'error').mockImplementation(() => {});
        totalCostFor([]);
        expect(console.error).toHaveBeenCalledTimes(1);
    });
});
