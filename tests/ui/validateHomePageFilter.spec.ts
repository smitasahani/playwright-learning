import { test, expect } from '@playwright/test';
import {  ProductsPage} from '../../pages/productPage';
import { AmazonHomePage, AmazonloginPage, signoutPage } from '../../pages/loginPage';
const email = process.env.AMAZON_EMAIL;
const password = process.env.AMAZON_PASSWORD;

if (!email || !password) {
  throw new Error('AMAZON_EMAIL and AMAZON_PASSWORD must be set');
}

test.describe('Product Filtering', () => {
  test.beforeEach(async ({ page }) => {
    // Runs before each test and signs in each page.
    await page.goto('/');
    await expect(page).toHaveURL(/amazon\.in/);
  });

test('login and Filter products by category', async ({ page }) => {
  const amazonHomePage = new AmazonHomePage(page);
  await amazonHomePage.open();
  await amazonHomePage.clickSignIn();
  const amazonloginPage = new AmazonloginPage(page);
  await amazonloginPage.login(email, password);
  console.log('Logged in successfully');

  const productsPage = new ProductsPage(page);
  await productsPage.filterByCategory('search-alias=computers');    
    });
/* 
test('Download File', async ({ page }) => {
page.on('download', async (download) => {

    // Wait for the download to complete
    const path = await download.path();
    console.log(`Downloaded file path: ${path}`);
  });

  // Trigger the download
  await page.click('a#download-link'); // Replace with the actual selector for the download link/button
  await expect(page).toHaveURL(/download/); // Optional: Verify that the page navigated to the download URL 

}); */

});