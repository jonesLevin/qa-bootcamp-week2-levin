# QA Bootcamp Week 2 Starter

## Steps to run tests
- Open terminal and run **npm install** to install all dependencies, the **npm playwright install chronium**, create a **.env** file in the root of the directory and copy the contents of **.env.example** into it.
- Run **npx test** to run all the tests in the test suit.
- To keep track of failed tests use the command **npx playwright test [test_file_location: optional] --trace on**
- To run test and view trace run **npx playwright test [test_file_location: optional] show-trace