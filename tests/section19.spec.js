// Section 19: HTML & Allure Reporting & CI/CD Jenkins Integration

// 100. How to generate HTML & Allure reporting for Playwright Framework tests

/*
a) In the config file, we have set the reporter as HTML, hence at end of every test there is a HTML report generated
This html report is visible in playwright-report
This report consists of logs (traces.zip), screenshots, videos, failures etc.   

b) Allure report is another way of reporting, a thrid party plugin
Install Command: npm install --save-dev @playwright/test allure-playwright
Report Command: npx playwright test --grep @uiControls --reporter=line,allure-playwright
After test execution: allure generate ./allure-results --clean
Open allure report: allure open ./allure-report
*/


// 101. How to create custom scripts to trigger the tests from package.json file

/*
a) Instead of running a long command again and again
we can store it in a variable and call that variable which would run that mentioned command
b) We can do this under 'package.json'
Example:
"scripts": {
    "test": "npx playwright test",
    "smoke": "npx playwright test --grep @smoke",
    "regression": "npx playwright test --grep @regression"
  }

Command to run: npm run smoke
npm run regression
*/


// 103. Integrate the Playwright framework with Jenkins and create parameterized Job

/*
a) First is to create a job 
Click new item -> name it -> Freestyle project -> Ok
b) Next it required path or git to the project
c) Now under Build
Select "Execute windows batch command" -> Give the commands which we give in terminal -> Save 
d) After saving well navigate to Dashboard
Build now -> this is run the command mentioned in the directory path 
e) We can parameterize the project 
Configure -> This project is parameterized -> Choice parameter -> Give Name, Choices (smoke, regression etc), Description 
-> Command -> npm run "%Name"
e) After save 
Build with parameters -> select the choices and it will run that choice
*/