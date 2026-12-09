
import { type Page ,expect} from '@playwright/test';

export class AmazonHomePage {
  constructor(private readonly page: Page) {}

  private get accountAndLists() {
    return this.page.getByRole('link', {
      name: /hello, sign in.*account & lists/i,
    });
  }

  private get signInLink() {
    return this.page.getByRole('link', {
      name: 'Sign in',
      exact: true,
    });
  }

  private get signinPanelTitle() {
    return this.page.getByRole('heading', { name: 'Sign in or create account' });
  }

   async open() {
    await this.page.goto('https://www.amazon.in');
  }

   async clickSignIn() {
    await this.accountAndLists.hover();
    await this.signInLink.click();
    await expect(this.signinPanelTitle).toBeVisible();
    await expect(this.page).toHaveURL(/ap\/signin/);
  }
}

export class AmazonloginPage {
    constructor(private readonly page: Page) {}

    private get usernameInput() {
        return this.page.getByLabel('Enter mobile number or email');   
    }

    private get continueButton() {
        return this.page.getByRole('button', { name: 'Continue' });
    }

    private get passwordInput() {
        return this.page.getByLabel('Password');
    }

    private get signInButton() {
        return this.page.getByRole('button', { name: 'Sign in' });
    }


async login(username: string,password: string) {
    await this.usernameInput.fill(username);
    await this.continueButton.click();
    console.log('URL after Continue:', this.page.url());
    await expect(this.page).toHaveURL(/ax\/claim/);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    //await expect(this.page).toHaveURL('?ref_=nav_signin');
    await expect(this.page.getByPlaceholder('Search Amazon.in')).toBeVisible();
    }
}

export class  signoutPage { 

    constructor(private readonly page: Page) {} 

     private get signinPanelTitle() {
     return this.page.getByRole('heading', { name: 'Sign in or create account' });
  }

    async signOut() {
        await this.page.getByRole('link', { name: /hello, .*account & lists/i }).hover();
        await this.page.getByRole('link', { name: 'Sign Out' }).click();
        await expect(this.signinPanelTitle).toBeVisible();   
        await expect(this.page).toHaveURL(/ap\/signin/);
    }

}