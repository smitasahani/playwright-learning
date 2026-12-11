import { test, expect } from '../../fixtures/baseFixtures';
import { getLoginUserByName } from '../../config/userLoader';
test('create Profile for user enterprise_worker_1', async ({page,
  loginPage,
  envConfig,
}) => {

  const user = getLoginUserByName('enterprise_worker_1');
  await loginPage.goto();
  await loginPage.Login(user.userName, envConfig.password);
  expect(await page.url()).toMatch(/login/);
 
});
