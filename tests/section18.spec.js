// Section 18: Test Retries , Serial & Parallel execution & Tagging Tests in Playwright

// 95. How to fix flaky tests with test retry option in playwright config file

/*
a) When multiple test executes, sometime some test will fail but when running it again it would pass.
This can be due to flakyness or unstable internet or scripting issues.
b) We can set retires in playwright config file 
c) After the complete execution of tests, in the reports, we can the check which tests passed, flaky or failed
Tests that executed on first attempt will be categorized as "Passed"
Tests that executed on retry will be categorized as "Flaky"
*/


// 96. Understand how playwright run tests in serial & parallel mode and update setting

/*
a) By default, tests run in serial mode for the tests in same file
Which means when a spec file is executed with multiple tests, one-by-one tests are executed.
b) When we trigger all the testfiles in the tests folder, all the testfiles will run in parallel,
but the test present in the testfile will run in serial.
c) Workers means number of processes or browsers in which the testfiles run.
When the worker is free, it picks and executes the next testfile.
We can override the default workers=5. 
*/


// 97. How to run tests parallely from the same file by extending test option behaviour

/*
a) We can run the tests in the same file in parallel.
test.describe.configure({mode: 'parallel'})
test("Test1")
test("Test2")
test("Test3")
b) We can also run the test in same file in serial.
This is used when tests are inter-dependent. This means if any test fails in the file.
The preceding tests will be skipped. Hence this is different from default.
test.describe.configure({mode: 'serial'})
test("Test1") // if this test fails, test 2&3 will be skipped
test("Test2")
test("Test3")
*/


// 98. Reason for test failures - Race condition - Fix them

/*
a) When 2 tests in different files behaves exactly the same in parallel execution, then there is a race condition
This would cause failures in tests.
If any test is known to perform exactly same then we can use 
test.skip
or using retires in config file.
*/


// 99. How to tag tests and control the execution from the command line parameters 

/*
a) We can use tags "@" to the tests and specifically run the tests which are tagged with name across any files
test (`@webUI UI testing`).....
We can tag multiple tests with same @ and run tests based on @.
Command: npx playwright test --grep @webUI
This comes handy for smoke, sanity testing, we can mark the tests for smoke or sanity.
*/