
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './Test/TestScript',

    testMatch: 'AdminTestscriptrole.spec.js',

    reporter: 'html',

    use: {
        headless: false
    }

});
