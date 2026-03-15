Feature: SauceDemo Login Scenarios

  Scenario Outline: Login test with different credentials
    Given user opens the SauceDemo login page
    When user enters username "<username>"
    And user enters password "<password>"
    And user clicks login
    Then "<expectedResult>" should be displayed

  Examples:
    | username               | password      | expectedResult                  |
    | standard_user          | secret_sauce  | products page                   |
    | standard_user          | wrong_pass    | error message                   |
    | wrong_user             | secret_sauce  | error message                   |
    | locked_out_user        | secret_sauce  | locked user error               |
    |                        |               | username required message       |