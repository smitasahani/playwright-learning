import { defineConfig, devices } from '@playwright/test';
import { loadEnvConfig } from './config/envLoader';


const envConfig = loadEnvConfig();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({

   timeout: 60_000,
     expect: {
     timeout: 5_000,
  },
  testDir: './tests/e2e',
 
  

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
 reporter: [
  ['html', { outputFolder: 'C:\\playwright-learning\\playwright-report', open: 'never' }],
  ['list'],
],
  use: {
    baseURL: envConfig.uiBaseUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },

  /* Configure projects for major browsers */
  projects: [

    {
      name: 'api',
      testMatch: /.*\.api-clients\.spec\.ts/,
    },
   
    {
    name: 'chromium',
    testMatch: /.*(\.e2e)?\.spec\.ts/,
    use: { ...devices['Desktop Chrome'] },
}



  /* {
   name: 'Microsoft Edge',
   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    
  }, 
 */
     //{
      // name: 'firefox',
      // use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },


  
/* const xml = readFileSync(path.resolve(__dirname, 'env.xml'), 'utf8');
const amazon = new XMLParser().parse(xml)?.credentials?.amazon;

if (
  typeof amazon?.email !== 'string' ||
  typeof amazon?.password !== 'string' ||
  !amazon.email ||
  !amazon.password
) {
  throw new Error('Env.xml must contain an Amazon email and password');
}

process.env.AMAZON_EMAIL = amazon.email;
process.env.AMAZON_PASSWORD = amazon.password;

 */

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });


});
