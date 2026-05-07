Feature: Bank Application Login

  @Positive
  Scenario: Validate Login to Banking application
    Given User is on the login page
    When User provides username and password and clicks on login button
    Then Validate user lands on dashboard page
    And Validate page is loaded successfully
    And Validate total balance is visible on dashboard page

  @Negative
  Scenario Outline: Validate invalid Login to Banking application
    Given User is on the login page
    When User provides invalid username "<username>" and password "<password>" and clicks on login button
    Then Message displayed as "<error_message>"

    Examples:
      | username | password | error_message                      |
      | abc      | 123      | Invalid username or password. Please try again. |
      | invalid  | test     | Invalid username or password. Please try again. |
      | admin    | wrong    | Invalid username or password. Please try again. |