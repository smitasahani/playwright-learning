import { test, expect } from '../../fixtures/baseFixtures';
import { getLoginUserByName } from '../../config/userLoader';
import { BookStorePage } from '../../pages/BookStorePage';

test.describe('Enterprise Bookstore E2E Flow', () => {
  test('Complete user journey in a single login session', async ({
    page,
    loginPage,
    profilePage,
    envConfig,
  }) => {
    const bookStorePage = new BookStorePage(page);
    const loginUser = getLoginUserByName('enterprise_worker_1');
    const registerUser = {
      ...getLoginUserByName('enterprise_worker_2'),
      firstName: 'Enterprise',
      lastName: 'Worker',
    };
    const targetBook = 'Git Pocket Guide';

    await test.step('1. Authenticate user once', async () => {
      await loginPage.goto();
      await loginPage.Login(loginUser.userName, envConfig.password);
      await expect(page).toHaveURL(/\/login/i);
    });

    await test.step('2. Navigate to registration / profile workflow', async () => {
      await profilePage.createProfileForUser(registerUser.userName, envConfig.password);
      await expect(page).toHaveURL(/\/register/i);
    });

    await test.step('3. Browse book store, validate headers, search, and select book', async () => {
      await bookStorePage.goto();
      await bookStorePage.validateBookColumnHeaders([
        'Image',
        'Title',
        'Author',
        'Publisher',
      ]);
      await bookStorePage.searchBook(targetBook);
      await bookStorePage.selectBook(targetBook);
    });
  });
});