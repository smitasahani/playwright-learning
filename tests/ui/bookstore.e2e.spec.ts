import { test, expect } from '../../fixtures/baseFixtures';
import { getLoginUserByName } from '../../config/userLoader';
import { BookStorePage } from '../../pages/BookStorePage';

test.describe('Bookstore Suite', () => {
  // Runs tests in order if later tests rely on state or navigation from earlier ones
  test.describe.configure({ mode: 'serial' });

  test('Login', async ({ page, loginPage, envConfig }) => {
    const user = getLoginUserByName('enterprise_worker_1');
    await loginPage.goto();
    await loginPage.Login(user.userName, envConfig.password);
    await expect(page).toHaveURL(/\/login/i);
  });

  test('Profile Creation', async ({ profilePage, envConfig }) => {
    const user = getLoginUserByName('enterprise_worker_2');
    await profilePage.createProfileForUser(user.userName, envConfig.password);
    await expect(profilePage.page).toHaveURL(/\/register/i);
  });

  test('Book Search and Select', async ({ page }) => {
    const bookStorePage = new BookStorePage(page);
    await bookStorePage.goto();
    await bookStorePage.validateBookColumnHeaders(['Image', 'Title', 'Author', 'Publisher']);
    await bookStorePage.selectBook('Git Pocket Guide');
    await expect(page).toHaveURL(/\/?search=/i); 
  });
})