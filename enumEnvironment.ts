// Create an enum to represent different testing environments
enum Environment{
LOCAL,
DEVELOPMENT,
STAGING,
PRODUCTION
}

// Create a function that accepts Environment enum as an argument
// void indicates that the function does not return any value
function runTest(env:Environment) {
  
// Print the environment in which the tests are running
console.log(`Running tests in ${Environment[env]} environment`);
}

// Call the function using different enum values
runTest(Environment.LOCAL);
runTest(Environment.DEVELOPMENT);
runTest(Environment.STAGING);
runTest(Environment.PRODUCTION);