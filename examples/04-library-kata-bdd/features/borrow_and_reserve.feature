Feature: Borrow and Reserve Books
  In order to manage a library
  As a reader
  I want to borrow and reserve books

  Scenario: Borrow a book successfully
    Given a book "b1" titled "Il Nome della Rosa" with 1 copies
    When reader "r1" borrows the book "b1"
    Then the loan should be created for reader "r1"
    And the book "b1" should have 0 copies available

  Scenario: Cannot borrow when no copies
    Given a book "b2" titled "Clean Code" with 0 copies
    When reader "r2" tries to borrow the book "b2"
    Then the borrow should fail with "CopiesUnavailableError"

  Scenario: Reserve when no copies
    Given a book "b3" titled "DDD" with 0 copies
    When reader "r3" reserves the book "b3"
    Then a reservation should exist for reader "r3" and book "b3"

  Scenario: Return assigns to reserver
    Given a book "b4" titled "Refactoring" with 1 copies
    And reader "rA" borrows the book "b4"
    And reader "rB" reserves the book "b4"
    When reader "rA" returns the book "b4"
    Then the active loan should be for reader "rB"