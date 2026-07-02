// test-db-connection-pothos.js
// Run with: node test-db-connection-pothos.js

process.on('unhandledRejection', (reason) => {
  console.error('UNHANDLED REJECTION:', reason);
});
process.on('exit', (code) => {
  console.log('--- process exiting with code:', code, '---');
});

console.log('Step 1: requiring sequelize...');
const Sequelize = require('sequelize');
console.log('Step 2: sequelize loaded OK. Version check:', require('sequelize/package.json').version);
console.log('Step 2b: pg version check:', require('pg/package.json').version);

console.log('Step 3: creating Sequelize instance...');
const connStr = process.env.DATABASE_URL || 'postgres://postgres:YOUR_PASSWORD@localhost:5432/pothos';
console.log('Using connection string (password hidden):', connStr.replace(/:[^:@]+@/, ':****@'));

const db = new Sequelize(connStr, {
  logging: console.log,
});
console.log('Step 4: Sequelize instance created. Attempting to authenticate...');

db.authenticate()
  .then(() => {
    console.log('SUCCESS: connection has been established.');
    return db.close();
  })
  .then(() => {
    console.log('Connection closed cleanly.');
  })
  .catch((err) => {
    console.error('AUTHENTICATE FAILED:');
    console.error(err);
  });

console.log('Step 5: authenticate() called, waiting for result...');