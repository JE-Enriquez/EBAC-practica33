
const { sumArray, countWords, findMax, isDivisible } = require('../functions/functions');

describe('Test of codepent functions: Practice 33', () => {
    it('Test with a array of numbers positves', () => {
        const pos = [1,2,3,4];
        const neg = [-1,-2,-3,-4];
        const arr = [];
        const cero = [0];
        
        expect(sumArray(pos)).toBe(10);
        expect(sumArray(neg)).toBe(-10);
        expect(sumArray(arr)).toBe(0);
        expect(sumArray(cero)).toBe(0);

    });

    it('Count words', () => {
        const txt1 = "Hola Mundo";
        const txt2 = " Hola ";
        const txt3 = "";
        const txt4 = "Hola  Mundo";

        expect(countWords(txt1)).toBe(2);
        expect(countWords(txt2)).toBe(1);
        expect(countWords(txt3)).toBe(0);
        expect(countWords(txt4)).toBe(2);

    });

    it('Find max number of array', () => {
        const arr1 = [1,2,3,4,5];
        const arr2 = [-1,-2,-3,-4,-5];
        const arr3 = [];
        const arr4 = [5,5,5,5,5];

        expect(findMax(arr1)).toBe(5);
        expect(findMax(arr2)).toBe(-1);
        expect(findMax(arr3)).toBeNull();
        expect(findMax(arr4)).toBe(5);

    });

    it('Is Divisible', () => {

        expect(isDivisible(5, 5)).toBe(true);
        expect(isDivisible(10, 3)).toBe(false);
        expect(isDivisible(10, 0)).toBe('No se puede dividir entre cero');
        expect(isDivisible(-10, 2)).toBe(true);
        expect(isDivisible(10, -2)).toBe(true);
    })

});