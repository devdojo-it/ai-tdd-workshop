import {stringCalculator} from '../src/string-calculator';

describe('string calculator', () => {
    test('should return 0', () => {
        // Arrange
        const value = '';

        // Act
        const result = stringCalculator(value);

        // Assert
        expect(result).toBe(0);
    });
});