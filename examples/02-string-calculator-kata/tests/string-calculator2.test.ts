import assert from "node:assert";
import {sumFromString} from "../src/string-calculator2";

describe('string calculator', () => {
    test.each([
        ["", 0],
        ["1", 1],
        ["2", 2],
        ["1,2", 3],
        ["1\n2", 3],
        ["4,5,7", 16],
        ["4,5,7,4,10", 30],
        ["4\n5,7,4,10", 30],
        ["4\n5,7,4\n10", 30],
    ])('the string "%s" summed gives %i', (string, expectedSum) => {
        assert.equal(sumFromString(string), expectedSum);
    })
});