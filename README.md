# SauceDemo Automation Testing

A professional **QA automation project** demonstrating login functionality testing on [SauceDemo](https://www.saucedemo.com/) using **Selenium WebDriver**, **Cucumber BDD**, **JavaScript**, and **Page Object Model (POM)**.  

This project includes **5 login scenarios**, **HTML reporting**, and a clean structure ready for GitHub portfolio showcase.

---

## Tech Stack

- **Automation Tool:** Selenium WebDriver  
- **Framework:** Cucumber BDD  
- **Language:** JavaScript (Node.js)  
- **Design Pattern:** Page Object Model (POM)  
- **Reporting:** Multiple Cucumber HTML Reporter  
- **Browser:** Chrome  

---

## Test Scenarios Covered

| Scenario No | Test Case Description               | Expected Result                    |
|------------|------------------------------------|-----------------------------------|
| 1          | Valid login                         | Products page should open          |
| 2          | Invalid password                    | Error message displayed            |
| 3          | Invalid username                    | Error message displayed            |
| 4          | Locked user login                   | Locked user error displayed        |
| 5          | Empty credentials                   | Username required message displayed|

> All scenarios are implemented using **data-driven Scenario Outline** for maintainability and efficiency.

---

## Project Structure
saucedemo-automation
│
├── features
│ └── login.feature
├── pages
│ └── loginPage.js
├── step-definitions
│ └── loginSteps.js
├── support
│ └── hooks.js
├── reports
│ ├── cucumber_report.json
│ └── html-report/index.html
├── report.js
├── package.json
└── cucumber.js

---

## Setup & Installation

1. **Clone the repository**

```bash
git clone https://github.com/<tanisha13162>/saucedemo-automation.git
cd saucedemo-automation

2.Install dependencies
npm install
 
3. Run the test
npm test

4.Generate HTML report
npm run report

5.Open the report
reports/html-report/index.html

Navigate to:
reports/html-report/index.html

Author:

Tanisha Sharma