# Roman Numbers Kata - Complex Business Logic with TDD

This kata focuses on implementing complex business logic using Test-Driven Development. You'll build a system to convert Arabic numbers to Roman numerals, which involves intricate rules and patterns that are perfect for practicing TDD with complex algorithms.

## Learning Objectives

- Apply TDD to complex business logic and algorithms
- Learn to break down complex problems into testable units
- Practice incremental algorithm development
- Master refactoring complex code while maintaining test coverage
- Understand how to test mathematical and algorithmic functions

## The Problem

Create a `convertToRomanNumbers` function that converts Arabic numbers to Roman numerals.

**Roman Numeral Rules:**
- I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000
- Numbers are formed by combining letters and adding their values
- When a smaller numeral appears before a larger one, subtract it (e.g., IV = 4, IX = 9)
- Only I, X, and C can be used for subtraction
- Only one smaller numeral can be subtracted from a larger one

## Getting Started

### Prerequisites
- Completed the String Calculator Kata
- Node.js (v18.14.0 or higher)
- npm (comes with Node.js)

### Installation
This kata is part of a monorepo. Install dependencies from the root:

```bash
# From the root directory
npm install
```

### Running Tests

```bash
# From this directory
npm test

# Or from the root directory
npm test --workspace=roman-numbers
```

### Watch Mode (Recommended for TDD)
```bash
# Run tests in watch mode for continuous feedback
npx jest --watch
```

## Step-by-Step Implementation

Follow these steps in order, building the algorithm incrementally:

### Step 1: Basic Numbers (1-3)
```typescript
test('should convert 1 to I', () => {
    expect(convertToRomanNumbers(1)).toBe('I');
});

test('should convert 2 to II', () => {
    expect(convertToRomanNumbers(2)).toBe('II');
});

test('should convert 3 to III', () => {
    expect(convertToRomanNumbers(3)).toBe('III');
});
```

### Step 2: Five and Ten
```typescript
test('should convert 5 to V', () => {
    expect(convertToRomanNumbers(5)).toBe('V');
});

test('should convert 10 to X', () => {
    expect(convertToRomanNumbers(10)).toBe('X');
});
```

### Step 3: Subtraction Cases
```typescript
test('should convert 4 to IV', () => {
    expect(convertToRomanNumbers(4)).toBe('IV');
});

test('should convert 9 to IX', () => {
    expect(convertToRomanNumbers(9)).toBe('IX');
});
```

### Step 4: Teens and Twenties
```typescript
test('should convert 11 to XI', () => {
    expect(convertToRomanNumbers(11)).toBe('XI');
});

test('should convert 14 to XIV', () => {
    expect(convertToRomanNumbers(14)).toBe('XIV');
});

test('should convert 19 to XIX', () => {
    expect(convertToRomanNumbers(19)).toBe('XIX');
});
```

### Step 5: Higher Tens
```typescript
test('should convert 20 to XX', () => {
    expect(convertToRomanNumbers(20)).toBe('XX');
});

test('should convert 40 to XL', () => {
    expect(convertToRomanNumbers(40)).toBe('XL');
});

test('should convert 50 to L', () => {
    expect(convertToRomanNumbers(50)).toBe('L');
});
```

### Step 6: Hundreds
```typescript
test('should convert 100 to C', () => {
    expect(convertToRomanNumbers(100)).toBe('C');
});

test('should convert 400 to CD', () => {
    expect(convertToRomanNumbers(400)).toBe('CD');
});

test('should convert 500 to D', () => {
    expect(convertToRomanNumbers(500)).toBe('D');
});

test('should convert 900 to CM', () => {
    expect(convertToRomanNumbers(900)).toBe('CM');
});
```

### Step 7: Thousands
```typescript
test('should convert 1000 to M', () => {
    expect(convertToRomanNumbers(1000)).toBe('M');
});

test('should convert 2000 to MM', () => {
    expect(convertToRomanNumbers(2000)).toBe('MM');
});
```

### Step 8: Complex Numbers
```typescript
test('should convert 1984 to MCMLXXXIV', () => {
    expect(convertToRomanNumbers(1984)).toBe('MCMLXXXIV');
});

test('should convert 3999 to MMMCMXCIX', () => {
    expect(convertToRomanNumbers(3999)).toBe('MMMCMXCIX');
});
```


## Test Organization

### Group by Complexity
```typescript
describe('convertToRomanNumbers', () => {
    describe('basic numbers', () => {
        // 1-10 tests
    });
    
    describe('subtraction cases', () => {
        // IV, IX, XL, XC, CD, CM tests
    });
    
    describe('complex numbers', () => {
        // Multi-digit numbers
    });
    
    describe('edge cases', () => {
        // Boundary conditions
    });
});
```

### Parameterized Tests
```typescript
describe.each([
    [1, 'I'],
    [2, 'II'],
    [3, 'III'],
    [4, 'IV'],
    [5, 'V']
])('convertToRomanNumbers(%i)', (input, expected) => {
    test(`should return "${expected}"`, () => {
        expect(convertToRomanNumbers(input)).toBe(expected);
    });
});
```

## Advanced Testing Techniques

### Testing Edge Cases
```typescript
describe('edge cases', () => {
    test('should handle 0', () => {
        expect(convertToRomanNumbers(0)).toBe('');
    });
    
    test('should handle maximum value', () => {
        expect(convertToRomanNumbers(3999)).toBe('MMMCMXCIX');
    });
    
    test('should throw error for invalid input', () => {
        expect(() => convertToRomanNumbers(-1)).toThrow();
        expect(() => convertToRomanNumbers(4000)).toThrow();
    });
});
```

## Project Structure

```
03-roman-numbers-kata/
├── src/
│   └── roman-numbers.ts      # Your implementation
├── tests/
│   └── roman-numbers.test.ts # Your tests
├── jest.config.js           # Jest configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
└── README.md              # This file
```


## Tips for Success

1. **Start simple**: Begin with basic numbers (1-10)
2. **Add complexity gradually**: Don't try to solve everything at once
3. **Test edge cases**: 0, negative numbers, large numbers
4. **Refactor frequently**: Keep your algorithm clean and readable
5. **Use descriptive test names**: They document the requirements

## Common Pitfalls

- **Over-optimization**: Focus on correctness first
- **Skipping edge cases**: Test boundary conditions
- **Complex algorithms**: Start simple, refactor to elegance
- **Not testing invalid input**: Handle error cases

## Roman Numeral Reference

| Arabic | Roman | Arabic | Roman | Arabic | Roman |
|--------|-------|--------|-------|--------|-------|
| 1      | I     | 10     | X     | 100    | C     |
| 2      | II    | 20     | XX    | 200    | CC    |
| 3      | III   | 30     | XXX   | 300    | CCC   |
| 4      | IV    | 40     | XL    | 400    | CD    |
| 5      | V     | 50     | L     | 500    | D     |
| 6      | VI    | 60     | LX    | 600    | DC    |
| 7      | VII   | 70     | LXX   | 700    | DCC   |
| 8      | VIII  | 80     | LXXX  | 800    | DCCC  |
| 9      | IX    | 90     | XC    | 900    | CM    |

## Next Steps

Once you've completed this kata:
1. Move to the **Library Kata** to learn BDD concepts
2. Experiment with different algorithm approaches
3. Try implementing the reverse function (Roman to Arabic)
4. Practice with more complex mathematical algorithms

Happy coding! 🏛️
