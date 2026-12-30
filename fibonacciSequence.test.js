import { fibSequence } from "./fibonacciSequence";
import { fibSequenceRec } from "./fibonacciSequence";


    describe('fibSequence', () => {
        test("First number is: 0", () => {
            expect(fibSequence([1])).toEqual([0])
        });
        test('First two numbers is 0 1', () => {
            expect(fibSequence(2)).toEqual([0, 1])
        });
        test("First 5 numbers are: 0 1 1 2 3", () => {
            expect(fibSequence(5)).toEqual([0, 1, 1, 2, 3])
        });
        test("First 10 numbers are: 0 1 1 2 3 5 8 13 21 34", () => {
            expect(fibSequence(10)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34])
        });
        test("Negative inputs are equal to 0", () => {
                    expect(fibSequence(-1)).toEqual([])
                });




    });