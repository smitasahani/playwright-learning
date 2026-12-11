import { BrowserContext, Page } from '@playwright/test';
import { test, expect } from '../../fixtures/baseFixtures';
import { getLoginUserByName } from '../../config/userLoader';
import { LoginPage } from '../../pages/loginPage';
import { ProfilePage } from '../../pages/ProfilePage';
import { BookStorePage } from '../../pages/BookStorePage';
import { BookDetailsPage } from '../../pages/BookDetailsPage';

test.describe('Bookstore Suite - Single Browser & Login Session', () => {
  // Ensures tests execute sequentially on the shared page
  test.describe.configure({ mode: 'serial' });

  let context: BrowserContext;
  let page: Page;
  let loginPage: LoginPage;
  let profilePage: ProfilePage;
  let bookStorePage: BookStorePage;
  let bookDetailsPage: BookDetailsPage;

  test.beforeAll(async ({ browser, envConfig }) => {
    // 1. Open one browser context & page for the entire describe block
    context = await browser.newContext({ baseURL: envConfig.uiBaseUrl });
    page = await context.newPage();

    // 2. Bind Page Objects to this shared page
    loginPage = new LoginPage(page);
    profilePage = new ProfilePage(page);
    bookStorePage = new BookStorePage(page);
    bookDetailsPage = new BookDetailsPage(page);

    // 3. Log in once
    const user = getLoginUserByName('enterprise_worker_1');
    await loginPage.goto();
    await loginPage.Login(user.userName, envConfig.password);
    await expect(page).toHaveURL(/\/login/i);
  });



  test('1. Profile Creation', async ({ envConfig }) => {
    const newUser = getLoginUserByName('enterprise_worker_2');

    await profilePage.createProfileForUser(newUser.userName, envConfig.password);
    await expect(page).toHaveURL(/\/register/i);
  });

  test('2. Book Search and Select', async () => {
    const targetBook = 'Git Pocket Guide';

    await bookStorePage.goto();
    await bookStorePage.validateBookColumnHeaders([
      'Image',
      'Title',
      'Author',
      'Publisher',
    ]);
    await bookStorePage.searchBook(targetBook);
    await bookStorePage.selectBook(targetBook);
    await expect(page).toHaveURL(/search=/i);
  });

  test('3. Validate Book Details', async () => {
    const expectedBookDetails = {
     
      title: 'Git Pocket Guide',
      author: 'Richard E. Silverman',
      publisher: 'O\'Reilly Media',
    
    };
    
    await bookDetailsPage.waitForLoaded();
    await bookDetailsPage.verifyBookDetails(expectedBookDetails);
    const popupPage = await bookDetailsPage.validateWebsiteOpensInNewWindow();
    await expect(popupPage).toHaveURL(/https:\/\/www\.oreilly\.com/i);

    // Optional: close the extra tab/window and return focus to the main page
    await popupPage.close();
    await bookDetailsPage.page.bringToFront();
  });

    test.afterAll(async () => {
    await context?.close();
  });
});