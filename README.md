# Playwright Web UI Automation

A Web UI Automation Testing project developed using **Playwright, JavaScript, and Node.js**. This project demonstrates automated functional testing of login, registration, navigation, and contact form workflows using the Page Object Model (POM).

## Project Overview

The project uses a sample QA Practice Portal to validate application functionality through automated browser tests.

## Technologies Used

- JavaScript
- Playwright
- Node.js
- Vite
- HTML and CSS
- Visual Studio Code

## Project Features

- Automated login functionality testing
- Registration form validation
- Positive and negative test scenarios
- Navigation testing
- Contact form submission testing
- Protected dashboard access validation
- Page Object Model (POM)
- Automated HTML test reporting

## Test Scenarios

| No. | Test Scenario | Expected Result |
|---|---|---|
| 1 | Valid login | User navigates to dashboard |
| 2 | Invalid login | Error message is displayed |
| 3 | Successful registration | Success message is displayed |
| 4 | Password mismatch | Validation error is displayed |
| 5 | Duplicate email registration | Duplicate email error is displayed |
| 6 | Navigation testing | Register and Contact pages open correctly |
| 7 | Contact form submission | Success message is displayed |
| 8 | Protected dashboard access | Unauthenticated user is redirected to login |

## Project Structure

```text
playwright-web-ui-automation/
├── src/
├── tests/
│   ├── pages/
│   │   ├── LoginPage.js
│   │   └── RegisterPage.js
│   ├── auth.spec.js
│   └── navigation-contact.spec.js
├── screenshots/
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.js
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/anubhav7631/-playwright-web-ui-automation.git
```

### 2. Navigate to the project directory

```bash
cd -playwright-web-ui-automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browser

```bash
npx playwright install chromium
```

## Running Tests

### Run all tests

```bash
npm test
```

### Run tests in headed mode

```bash
npm run test:headed
```

### Open HTML test report

```bash
npm run report
```

## Test Execution Results

The project contains eight automated test cases covering authentication, registration, navigation, and contact form functionality.

**Test execution results:** Update this section with the latest actual test results after running the test suite.

## Key Learning Outcomes

- Writing automated UI test cases using Playwright.
- Implementing Page Object Model (POM).
- Working with locators and assertions.
- Validating positive and negative test scenarios.
- Identifying application defects through automation testing.
- Generating and analyzing HTML test reports.

## Author

**Anubhav Kumar**

- GitHub: [anubhav7631](https://github.com/anubhav7631)
- LinkedIn: [Anubhav Kumar](https://www.linkedin.com/in/anubhavkumar-dev/)