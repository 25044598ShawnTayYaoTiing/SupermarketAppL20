const path = require('path');

// The supplied lesson files contain the application in a nested folder.
// Switch to it so relative paths such as views/ and public/ resolve correctly.
process.chdir(path.join(__dirname, 'SupermarketApp'));
require('./SupermarketApp/app');
