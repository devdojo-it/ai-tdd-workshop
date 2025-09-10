import {convertToRomanNumbers} from '../src/roman-numbers';

describe('roman numbers', () => {
    test('should return empty', () => {
        // Arrange
        const value = 0;

        // Act
        const result = convertToRomanNumbers(value);

        // Assert
        expect(result).toBe('');
    });
});

describe('roman numbers 2', () => {
    test.each([
        [1, 'I'],
        [2, 'II'],
        [3, 'III'],
        [4, 'IV'],
        [5, 'V'],
        [6, 'VI'],
        [7, 'VII'],
        [8, 'VIII'],
        [9, 'IX'],
        [10, 'X'],
    ])('should convert %i to %s', (value, expectedResult) => {
        const result = convertToRomanNumbers(value);

        expect(result).toBe(expectedResult);
    });
});