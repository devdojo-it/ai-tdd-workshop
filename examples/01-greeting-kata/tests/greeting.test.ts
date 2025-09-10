import { greeting } from '../src/greeting';

describe('greeting', () => {
    test('should return a greeting with the given name', () => {
        // Arrange
        const name = 'Alice';

        // Act
        const result = greeting(name);

        // Assert
        expect(result).toBe('Hello, Alice!');
    });

    test('should return a greeting to a stranger if no name is given', () => {
        // Arrange
        const name = '';

        // Act
        const result = greeting(name);

        // Assert
        expect(result).toBe('Hello, stranger!');
    });
});