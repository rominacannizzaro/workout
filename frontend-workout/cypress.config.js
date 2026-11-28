const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    env: {
      apiUrl: process.env.API_URL || 'http://localhost:3001'
    },
    specPattern: 'cypress/integration/**/*.spec.js',
    supportFile: 'cypress/support/index.js'
  }
});
