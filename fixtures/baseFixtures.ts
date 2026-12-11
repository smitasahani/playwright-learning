import { test as base, expect } from '@playwright/test';
import { loadEnvConfig, type EnvConfig } from '../config/envLoader';
import { LoginPage } from '../pages/loginPage';
import { ProfilePage } from '../pages/ProfilePage';
type BaseFixtures = {
  envConfig: EnvConfig;
  loginPage: LoginPage;
  profilePage: ProfilePage;
};

export const test = base.extend<BaseFixtures>({
  // Fixture 1: loads Env.xml
  envConfig: async ({}, use) => {
    const config = loadEnvConfig();
    await use(config);
  },

  // Fixture 2: maps LoginPage to Playwright's `page`
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  // Fixture 3: map ProfilePage to Playwright's `page`
  profilePage: async ({ page }, use) => {
    const profilePage = new ProfilePage(page);
    await use(profilePage);
  },

  
});

export { expect };