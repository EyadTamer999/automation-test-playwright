Hello There!

This is my Playwright Test Automation Project, it is written in TypeScript and uses the Playwright library.

You will need to first install the dependencies by running the following command:

```
npm install
```

Then you can run the tests by running the following command:

```
pnpm run test:ui 
```
This will open the Playwright Test UI, where you can run the tests and see the results.


Now let me explain a bit about the tests.
We have 5 TCs that are written in the purchaseFlight.spec.ts file.

TC 1: Boston to Berlin, Flight 2
TC 2: All parameters random
TC 3: Boston to Boston (should fail validation)
TC 4: Paris to Berlin, Flight 0 (should fail validation)
TC 5: New York to London, Flight 1

They all should pass, except for TC 5 and this fails because the New York to London flight is not available in the dropdown of the home page.
TC 3 and TC 4 are negative tests that are expected to fail.
TC 3 fails validation because the departure and destination cities cannot be the same, in which the TC passes the expected result
TC 4 fails validation because the flight sequence must be >= 1, in which the TC also passes the expected result

Now let me explain a bit about the code.
The project is written in Page Object Model (POM) pattern, where each page has its own page object class.
We use that page object classes to interact with the pages and perform actions on them.
Utils folder contains the helper functions that are used to fill in the purchase form and validate the results, for better readability and maintainability.

The tests are then written in the test files like purchaseFlight.spec.ts (some frameworks even go and write them in gurkin style cucumber for better DX)