import {type BrowserContext,type Page,test as base,expect} from '@playwright/test';
import { AmazonHomePage, AmazonloginPage } from '../pages/loginPage';

type AppFixtures = {
  context: BrowserContext;
};

type AppWorkerFixtures = {
  authPage: Page;
  amazonHomePage: AmazonHomePage;
  amazonLoginPage: AmazonloginPage;
};

let authenticatedState:
  | Awaited<ReturnType<BrowserContext['storageState']>>
  | undefined;

export async function saveAuthenticatedState(context: BrowserContext) {
  authenticatedState = await context.storageState();
}

export const test = base.extend<AppFixtures, AppWorkerFixtures>({
  context: async ({ browser }, use) => {
    if (!authenticatedState) {
      throw new Error('Authentication state was not initialized in beforeAll');
    }

    const context = await browser.newContext({
      storageState: authenticatedState,
    });
    try {
      await use(context);
    } finally {
      await context.close();
    }
  },
  authPage: [
    async ({ browser }, use) => {
      const context = await browser.newContext();
      try {
        await use(await context.newPage());
      } finally {
        await context.close();
      }
    },
    { scope: 'worker' },
  ],
  amazonHomePage: [
    async ({ authPage }, use) => {
      await use(new AmazonHomePage(authPage));
    },
    { scope: 'worker' },
  ],
  amazonLoginPage: [
    async ({ authPage }, use) => {
      await use(new AmazonloginPage(authPage));
    },
    { scope: 'worker' },
  ],
});

export { expect };