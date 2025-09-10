export function convertToRomanNumbers(value: number): string {
    let result = '';

    while (value !== 0) {
        if (value < 9 && value >= 5) {
            result += 'V';
            value -= 5;
        }
        else if (value === 4) {
            result += 'IV';
            value -= 4;
        }

        else if (value <= 3) {
            result += 'I';
            value--;
        }
        else {
            value --;
        }
    }

    return result;
}