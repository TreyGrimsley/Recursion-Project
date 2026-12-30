import { mergeSort } from "./mergeSort";

describe('mergeSort', () =>{
    test('Empty array is equals []', () =>{
        expect(mergeSort([])).toEqual([])
    });
    test('Double digit numbers stay untouched', () =>{
        expect(mergeSort([73])).toEqual([73])
    });
    test('Ordered arrays stay ordered', () =>{
        expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5])
    });
    test('Mixed arrays become ordered ', () =>{
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13])
    });
})