# Library Kata - Behavior-Driven Development (BDD)

This kata introduces Behavior-Driven Development (BDD) using Cucumber and Gherkin syntax. You'll learn how to write tests from a business perspective, focusing on behavior rather than implementation details.

## Learning Objectives

- Understand the difference between TDD and BDD
- Learn Gherkin syntax for writing feature specifications
- Master Cucumber step definitions in TypeScript
- Practice writing tests from a business stakeholder perspective
- Learn to organize BDD tests and maintain them

## The Problem

Create a simple library management system that handles books, borrowing, and returning operations.

**Business Requirements:**
- A library can have books with titles and authors
- Users can borrow books from the library
- Users can return books to the library
- The system should track which books are available and which are borrowed
- Users should not be able to borrow the same book twice
- Users should not be able to return books they haven't borrowed

## Getting Started

### Prerequisites
- Completed the previous TDD katas
- Node.js (v18.14.0 or higher)
- npm (comes with Node.js)

### Installation
This kata is part of a monorepo. Install dependencies from the root:

```bash
# From the root directory
npm install
```

### Running BDD Tests

```bash
# From this directory
npm run bdd

# Or from the root directory
npm run bdd --workspace=library-kata-bdd
```

### Watch Mode (Recommended for BDD)
```bash
# Run tests in watch mode for continuous feedback
npx cucumber-js --watch
```

## BDD vs TDD

### TDD (Test-Driven Development)
- **Focus**: Technical implementation
- **Perspective**: Developer
- **Tests**: Unit tests, integration tests
- **Language**: Programming language (TypeScript)

### BDD (Behavior-Driven Development)
- **Focus**: Business behavior
- **Perspective**: Business stakeholder
- **Tests**: Feature specifications
- **Language**: Natural language (Gherkin)

## Gherkin Syntax

Gherkin uses a structured format to describe behavior:

```gherkin
Feature: Feature Name
  As a [role]
  I want [functionality]
  So that [benefit]

  Scenario: Scenario Name
    Given [initial context]
    When [event occurs]
    Then [expected outcome]
```

## Step-by-Step Implementation

### Step 1: Basic Library Setup
Create your first feature file:

```gherkin
# features/library.feature
Feature: Library Management
  As a librarian
  I want to manage books in the library
  So that users can find and borrow books

  Scenario: Library starts empty
    Given the library has no books
    When I check the library status
    Then the library should be empty
```

### Step 2: Adding Books
```gherkin
Scenario: Adding a book to the library
  Given the library has no books
  When I add a book titled "The Great Gatsby" by "F. Scott Fitzgerald"
  Then the library should have 1 book
  And the book "The Great Gatsby" should be available
```

### Step 3: Borrowing Books
```gherkin
Scenario: Borrowing a book
  Given the library has a book titled "The Great Gatsby" by "F. Scott Fitzgerald"
  When I borrow the book "The Great Gatsby"
  Then the book "The Great Gatsby" should be borrowed
  And the library should have 0 available books
```

### Step 4: Returning Books
```gherkin
Scenario: Returning a borrowed book
  Given I have borrowed the book "The Great Gatsby"
  When I return the book "The Great Gatsby"
  Then the book "The Great Gatsby" should be available
  And the library should have 1 available book
```

### Step 5: Error Handling
```gherkin
Scenario: Cannot borrow non-existent book
  Given the library has no books
  When I try to borrow the book "Non-existent Book"
  Then I should get an error "Book not found"

Scenario: Cannot borrow already borrowed book
  Given the book "The Great Gatsby" is already borrowed
  When I try to borrow the book "The Great Gatsby"
  Then I should get an error "Book is already borrowed"
```

## Step Definitions

Create step definitions in TypeScript:

```typescript
// steps/library.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { Library } from '../src/library';
import { CustomWorld } from './world';

Given('the library has no books', function (this: CustomWorld) {
    this.library = new Library();
});

When('I add a book titled {string} by {string}', function (this: CustomWorld, title: string, author: string) {
    this.library.addBook(title, author);
});

Then('the library should have {int} book', function (this: CustomWorld, expectedCount: number) {
    expect(this.library.getBookCount()).toBe(expectedCount);
});
```

## World Object

Use the World object to share state between steps:

```typescript
// steps/world.ts
import { IWorldOptions, World as CucumberWorld } from '@cucumber/cucumber';
import { Library } from '../src/library';

export class CustomWorld extends CucumberWorld {
    library: Library;
    lastError: string | null = null;

    constructor(options: IWorldOptions) {
        super(options);
        this.library = new Library();
    }
}
```

## Feature File Organization

### Group by Business Capability
```
features/
├── library-management.feature    # Core library operations
├── borrowing.feature            # Book borrowing scenarios
├── returning.feature            # Book returning scenarios
└── error-handling.feature       # Error scenarios
```

### Use Tags for Organization
```gherkin
@library @core
Feature: Library Management
  # Core library features

@borrowing @user-action
Feature: Book Borrowing
  # Borrowing scenarios

@error @validation
Feature: Error Handling
  # Error scenarios
```

## Advanced BDD Patterns

### Data Tables
```gherkin
Scenario: Adding multiple books
  Given the library has no books
  When I add the following books:
    | Title                | Author           |
    | The Great Gatsby     | F. Scott Fitzgerald |
    | To Kill a Mockingbird | Harper Lee       |
    | 1984                 | George Orwell    |
  Then the library should have 3 books
```

### Scenario Outlines
```gherkin
Scenario Outline: Borrowing different books
  Given the library has a book titled "<title>" by "<author>"
  When I borrow the book "<title>"
  Then the book "<title>" should be borrowed

  Examples:
    | title                | author           |
    | The Great Gatsby     | F. Scott Fitzgerald |
    | To Kill a Mockingbird | Harper Lee       |
    | 1984                 | George Orwell    |
```

### Background
```gherkin
Feature: Book Operations
  Background:
    Given the library has no books
    And I add a book titled "The Great Gatsby" by "F. Scott Fitzgerald"
    And I add a book titled "1984" by "George Orwell"

  Scenario: Borrowing a book
    When I borrow the book "The Great Gatsby"
    Then the book "The Great Gatsby" should be borrowed
```

## Project Structure

```
04-library-kata-bdd/
├── features/
│   ├── library.feature          # Feature specifications
│   └── sanity.feature          # Environment check
├── steps/
│   ├── library.steps.ts        # Step definitions
│   ├── hooks.ts               # Setup/teardown
│   └── world.ts               # World object
├── src/
│   └── library.ts             # Your implementation
├── cucumber.js                # Cucumber configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies and scripts
└── README.md                # This file
```

## Cucumber Configuration

The `cucumber.js` file configures the test runner:

```javascript
module.exports = {
    default: {
        require: ["./steps/**/*.ts"],
        worldParameters: {},
        import: [],
        format: ["progress"],
        requireModule: ["ts-node/register"],
        world: "./steps/world.ts"
    }
};
```

## Step Definition Patterns

### Basic Steps
```typescript
Given('the library has no books', function (this: CustomWorld) {
    this.library = new Library();
});

When('I add a book titled {string} by {string}', function (this: CustomWorld, title: string, author: string) {
    this.library.addBook(title, author);
});

Then('the library should have {int} book', function (this: CustomWorld, expectedCount: number) {
    expect(this.library.getBookCount()).toBe(expectedCount);
});
```

### Error Handling Steps
```typescript
When('I try to borrow the book {string}', function (this: CustomWorld, title: string) {
    try {
        this.library.borrowBook(title);
    } catch (error) {
        this.lastError = error.message;
    }
});

Then('I should get an error {string}', function (this: CustomWorld, expectedError: string) {
    expect(this.lastError).toBe(expectedError);
});
```

### Data Table Steps
```typescript
When('I add the following books:', function (this: CustomWorld, dataTable: DataTable) {
    const books = dataTable.hashes();
    books.forEach(book => {
        this.library.addBook(book.Title, book.Author);
    });
});
```

## Tips for Success

1. **Write from business perspective**: Think like a stakeholder
2. **Use natural language**: Make scenarios readable by non-technical people
3. **Keep steps atomic**: Each step should do one thing
4. **Reuse steps**: Don't duplicate step definitions
5. **Test behavior, not implementation**: Focus on what the system does

## Common Pitfalls

- **Too technical language**: Use business terms, not technical jargon
- **Overly complex scenarios**: Keep scenarios simple and focused
- **Tight coupling**: Steps should be independent
- **Missing error scenarios**: Test both happy path and error cases

## BDD Best Practices

### Good Scenario Names
```gherkin
Scenario: User can borrow an available book
Scenario: System prevents borrowing non-existent book
Scenario: User can return a borrowed book
```

### Bad Scenario Names
```gherkin
Scenario: Test borrowing
Scenario: Error case
Scenario: Return book
```

### Good Step Definitions
```gherkin
Given the library has a book titled "The Great Gatsby" by "F. Scott Fitzgerald"
When I borrow the book "The Great Gatsby"
Then the book "The Great Gatsby" should be borrowed
```

### Bad Step Definitions
```gherkin
Given setup library with book
When call borrow method
Then check book status
```

## Running Specific Tests

```bash
# Run specific feature
npx cucumber-js features/library.feature

# Run scenarios with specific tags
npx cucumber-js --tags "@library"

# Run in watch mode
npx cucumber-js --watch

# Generate HTML report
npx cucumber-js --format html:report.html
```

## Next Steps

Once you've completed this kata:
1. Practice writing more complex business scenarios
2. Learn about BDD tools for other languages
3. Explore BDD in team environments
4. Try implementing the reverse scenarios (returning books)

Happy coding! 📚
