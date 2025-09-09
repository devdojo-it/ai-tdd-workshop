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