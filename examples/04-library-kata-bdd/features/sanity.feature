Feature: Sanity Check
  As a developer
  I want to verify that the BDD environment is working
  So that I can proceed with implementing features

  Scenario: Environment is ready
    Given the environment is ready
    When I run cucumber
    Then the test should pass