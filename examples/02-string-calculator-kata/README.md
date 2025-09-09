# String Calculator Kata - TDD with Edge Cases

This kata builds upon the basic TDD concepts from the Greeting Kata, focusing on handling edge cases, error conditions, and more complex business logic using Test-Driven Development.

## Learning Objectives

- Master the Red-Green-Refactor cycle with complex requirements
- Learn to handle edge cases and error conditions
- Practice incremental test development
- Understand how to refactor while maintaining test coverage
- Learn about test organization for complex scenarios

## The Problem

Create a `stringCalculator` function that takes a string of numbers and returns their sum.

**Requirements:**
- Empty string returns 0
- Single number returns that number
- Two numbers separated by comma returns their sum
- Handle newlines as delimiters
- Support different delimiters
- Throw exceptions for negative numbers
- Numbers bigger than 1000 should be ignored
- Support multiple delimiters

## Getting Started

### Prerequisites
- Completed the Greeting Kata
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
npm test --workspace=string-calculator
```

### Watch Mode (Recommended for TDD)
```bash
# Run tests in watch mode for continuous feedback
npx jest --watch
```

## Step-by-Step Implementation

Follow these steps in order, implementing one requirement at a time:

### Step 1: Empty String
```typescript
test('should return 0 for empty string', () => {
    expect(stringCalculator('')).toBe(0);
});
```

### Step 2: Single Number
```typescript
test('should return the number for single input', () => {
    expect(stringCalculator('1')).toBe(1);
    expect(stringCalculator('42')).toBe(42);
});
```

### Step 3: Two Numbers
```typescript
test('should return sum of two numbers', () => {
    expect(stringCalculator('1,2')).toBe(3);
    expect(stringCalculator('10,20')).toBe(30);
});
```

### Step 4: Multiple Numbers
```typescript
test('should return sum of multiple numbers', () => {
    expect(stringCalculator('1,2,3')).toBe(6);
    expect(stringCalculator('1,2,3,4,5')).toBe(15);
});
```

### Step 5: Newline Delimiters
```typescript
test('should handle newlines as delimiters', () => {
    expect(stringCalculator('1\n2,3')).toBe(6);
    expect(stringCalculator('1\n2\n3')).toBe(6);
});
```

### Step 6: Custom Delimiters
```typescript
test('should support custom delimiters', () => {
    expect(stringCalculator('//;\n1;2')).toBe(3);
    expect(stringCalculator('//|\n1|2|3')).toBe(6);
});
```

### Step 7: Negative Numbers
```typescript
test('should throw exception for negative numbers', () => {
    expect(() => stringCalculator('-1,2')).toThrow('Negatives not allowed: -1');
    expect(() => stringCalculator('1,-2,-3')).toThrow('Negatives not allowed: -2,-3');
});
```

### Step 8: Numbers Bigger Than 1000
```typescript
test('should ignore numbers bigger than 1000', () => {
    expect(stringCalculator('1000,2')).toBe(1002);
    expect(stringCalculator('1001,2')).toBe(2);
    expect(stringCalculator('2000,1001,5')).toBe(5);
});
```

### Step 9: Multiple Custom Delimiters
```typescript
test('should support multiple custom delimiters', () => {
    expect(stringCalculator('//[***]\n1***2***3')).toBe(6);
    expect(stringCalculator('//[*][%]\n1*2%3')).toBe(6);
});
```

## TDD Workflow for Complex Features

### 1. Red - Write the Failing Test
Start with the simplest case and build up complexity.

### 2. Green - Minimal Implementation
Write just enough code to make the current test pass.

### 3. Refactor - Clean Up
Improve the code while keeping all tests green.

### 4. Repeat
Move to the next test case and repeat the cycle.

## Test Organization Tips

### Group Related Tests
```typescript
describe('stringCalculator', () => {
    describe('basic functionality', () => {
        // Basic tests here
    });
    
    describe('edge cases', () => {
        // Edge case tests here
    });
    
    describe('error handling', () => {
        // Error tests here
    });
});
```

### Use Descriptive Test Names
```typescript
test('should return 0 when input is empty string', () => {
    // Test implementation
});

test('should throw exception with all negative numbers when input contains negatives', () => {
    // Test implementation
});
```

## Common Patterns

### Testing Exceptions
```typescript
test('should throw specific error', () => {
    expect(() => {
        stringCalculator('invalid input');
    }).toThrow('Expected error message');
});
```

### Testing Multiple Scenarios
```typescript
test.each([
    ['', 0],
    ['1', 1],
    ['1,2', 3],
    ['1,2,3', 6]
])('should return %s for input "%s"', (input, expected) => {
    expect(stringCalculator(input)).toBe(expected);
});
```

## Project Structure

```
02-string-calculator-kata/
├── src/
│   └── string-calculator.ts    # Your implementation
├── tests/
│   └── string-calculator.test.ts # Your tests
├── jest.config.js              # Jest configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               # Dependencies and scripts
└── README.md                 # This file
```

## Advanced Jest Features

### Parameterized Tests
```typescript
describe.each([
    ['1,2,3', 6],
    ['4,5,6', 15],
    ['10,20,30', 60]
])('stringCalculator(%s)', (input, expected) => {
    test(`should return ${expected}`, () => {
        expect(stringCalculator(input)).toBe(expected);
    });
});
```

### Setup and Teardown
```typescript
beforeEach(() => {
    // Setup before each test
});

afterEach(() => {
    // Cleanup after each test
});
```

## Tips for Success

1. **One test at a time**: Don't jump ahead
2. **Read error messages carefully**: They guide your implementation
3. **Refactor frequently**: Keep your code clean
4. **Test edge cases**: Empty strings, single items, large numbers
5. **Use descriptive names**: Tests are documentation

## Common Pitfalls

- **Over-engineering**: Start simple, add complexity gradually
- **Skipping tests**: Every requirement needs a test first
- **Not refactoring**: Clean code is maintainable code
- **Testing implementation details**: Test behavior, not internals

## Next Steps

Once you've completed this kata:
1. Move to the **Roman Numbers Kata** for complex business logic
2. Practice the **Library Kata** to learn BDD concepts
3. Experiment with different test organization strategies

Happy coding! 🧮
