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

    test('should return 1 if "1" is passed', () => {
        // Arrange
        const value = '1';

        // Act
        const result = stringCalculator(value);

        // Assert
        expect(result).toBe(1);
    });

    test('should return 3 if "1,2" is passed', () => {
        // Arrange
        const value = '1,2';

        // Act
        const result = stringCalculator(value);

        // Assert
        expect(result).toBe(3);
    });

    test('should sum many numbers', () => {
        // Arrange
        const value = '1,2,3';

        // Act
        const result = stringCalculator(value);

        // Assert
        expect(result).toBe(6);
    });

    test('could have a \\n separator', () => {
        // Arrange
        const value = '1\n2,3';

        // Act
        const result = stringCalculator(value);

        // Assert
        expect(result).toBe(6);
    });

});