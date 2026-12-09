import { test, expect } from '@playwright/test';
import { AmazonHomePage, AmazonloginPage, signoutPage } from '../../pages/loginPage';

const email = process.env.AMAZON_EMAIL;
const password = process.env.AMAZON_PASSWORD;

if (!email || !password) {
  throw new Error('AMAZON_EMAIL and AMAZON_PASSWORD must be set');
}

test.describe('Login', () => {
test.beforeEach(async ({ page }) => {
    // Runs before each test and signs in each page.
    await page.goto('/');
    await expect(page).toHaveURL(/amazon\.in/); 
  });

test('should sign in to Amazon', async ({ page }) => {
  // Runs before each test and signs in each page.
  const amazonHomePage = new AmazonHomePage(page);
  await amazonHomePage.open();
  await amazonHomePage.clickSignIn();
  const amazonloginPage = new AmazonloginPage(page);
  await amazonloginPage.login(email, password);
  console.log('Logged in successfully');

});


test.afterEach(async ({ page }) => {
  {
    await page.screenshot({ path: `screenshots/${Date.now()}.png`, fullPage: true });
  }

 });

});
