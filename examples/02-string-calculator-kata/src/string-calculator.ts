export function stringCalculator(value: string): number {
    if (value === '') {
        return 0;
    }

    const numbers = value
        .replace("\n", ',')
        .split(',')
        .map(Number);

    return numbers.reduce((carry, value) => carry + value, 0);

}