import { test, expect } from '../../fixtures/baseFixtures';
import { getRegisterUserByName } from '../../config/userLoader';
test('create Profile for user enterprise_worker_1', async ({page,
profilePage,
  envConfig,
}) => {

  const user = getRegisterUserByName('enterprise_worker_1');
  await profilePage.goto();
  await profilePage.createProfileForUser(user.userName, envConfig.password);
 
});
