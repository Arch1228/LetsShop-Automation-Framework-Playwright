const { defineConfig } = require('@playwright/test');
const dotenv = require('dotenv');
const envFile = process.env.TEST_ENV || 'qa';
dotenv.config({
  path:`.env.${envFile}`
});

module.exports = defineConfig({
  
  testDir: './tests',
  timeout: 30 * 1000,
  expect: 
  {
    timeout: 5*1000
  },
  projects:[
    /*{
      name:'setup',
      testMatch:'auth.setup.spec.js'
    },*/
    {
      name:'chromium',
      //dependencies:['setup'],
      use: 
    {
        baseURL: process.env.APP_BASE_URL,
        //storageState: 'Utilities/auth/state.json',
        browserName: 'chromium',
        channel:'chrome',
        headless:false,
        testIdAttribute:'data-id'
    }
  }
]
});
