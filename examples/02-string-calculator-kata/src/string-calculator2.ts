export function sumFromString(input: string): number {
    if (!input.trim()) return 0;

    return input
        .split(/,|\n/)                     // split by comma or newline
        .map(s => s.trim())                // trim spaces around numbers
        .filter(s => s.length > 0)         // remove empties
        .map(num => Number(num))           // convert to number
        .reduce((a, b) => a + b, 0);       // sum up
}