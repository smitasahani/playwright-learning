import { expect } from '@playwright/test';
import {saveAuthenticatedState,test,} from '../../fixtures/AppFixture';
import { ProductsPage } from '../../pages/productPage';

test.describe('Product search', () => {
  test.beforeAll(async ({ authPage, amazonHomePage, amazonLoginPage }) => {
    const email = process.env.AMAZON_EMAIL;
    const password = process.env.AMAZON_PASSWORD;
    if (!email || !password) {
      throw new Error('AMAZON_EMAIL and AMAZON_PASSWORD must be set');
    }

    await amazonHomePage.open();
    await amazonHomePage.clickSignIn();
    await amazonLoginPage.login(email, password);
    await saveAuthenticatedState(authPage.context());
  });

  test('searches for a product while signed in', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await expect(page.getByPlaceholder('Search Amazon.in')).toBeVisible();
    await productsPage.searchProduct('laptop');
    await expect(page).toHaveURL(/s\?k=laptop/);
    await productsPage.filterByCategory('search-alias=computers');
    await expect(page).toHaveURL(/s\?k=laptop&rh=n%3A976419031/);
  });

  test('Add the Product to Cart', async ({ page }) => {
});

});
