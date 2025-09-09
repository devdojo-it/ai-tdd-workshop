# Greeting Kata - TDD Basics

This is the first kata in the AI TDD Workshop, designed to introduce you to the fundamentals of Test-Driven Development (TDD) using Jest and TypeScript.

## Learning Objectives

- Understand the Red-Green-Refactor cycle
- Learn basic Jest testing syntax
- Practice writing simple functions using TDD
- Get familiar with TypeScript in a testing context

## The Problem

Create a `greeting` function that takes a name as input and returns a personalized greeting message.

**Requirements:**
- The function should accept a string parameter `name`
- It should return a string in the format: `"Hello, {name}!"`
- Handle basic edge cases (empty string, special characters)

## Getting Started

### Prerequisites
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
npm test --workspace=greeting
```

### Watch Mode (Recommended for TDD)
```bash
# Run tests in watch mode for continuous feedback
npx jest --watch
```

## Tips for Success

1. **Start small**: Write the simplest test first
2. **One test at a time**: Don't write multiple tests before implementing
3. **Run tests frequently**: After every small change
4. **Read error messages**: Jest provides helpful feedback
5. **Use descriptive test names**: They serve as documentation

## Next Steps

Once you've completed this kata:
1. Move to the **String Calculator Kata** for more complex TDD
2. Practice edge case handling
3. Learn about test organization and structure

Happy coding! 🚀
