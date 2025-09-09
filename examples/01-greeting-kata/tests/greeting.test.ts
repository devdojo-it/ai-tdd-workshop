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
});