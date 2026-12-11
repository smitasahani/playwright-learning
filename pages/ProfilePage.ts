import { Locator, Page } from '@playwright/test';
import { getRegisterUserByName,
  type RegisterUser,
} from '../config/userLoader';

export class ProfilePage {
  readonly page: Page;
  readonly Registerlink: Locator;
  readonly Loginlink: Locator;
  readonly Reg_FirstName: Locator;
  readonly Reg_LastName: Locator;
  readonly Reg_UserName: Locator;
  readonly Reg_Password: Locator;
  readonly RegisterButton: Locator;
  readonly backToLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.Registerlink = page.getByRole('link', { name: 'Register' });
    this.Loginlink = page.getByRole('link', { name: 'Login' });
    this.Reg_FirstName = page.getByRole('textbox', { name: 'First Name' });
    this.Reg_LastName = page.getByRole('textbox', { name: 'Last Name' });
    this.Reg_UserName = page.getByRole('textbox', { name: 'Username' });
    this.Reg_Password = page.getByRole('textbox', { name: 'Password' });
    this.RegisterButton = page.getByRole('button', { name: 'Register' });
    this.backToLoginLink = page.getByRole('link', { name: 'Back to Login' });
  }

  async goto() {
    await this.page.goto('/profile', { waitUntil: 'domcontentloaded' });
  }

  async clickRegisterLink() {
    await this.Registerlink.click();
  }

  async clickLoginLink() {
    await this.Loginlink.click();
  }

  async clickRegisterButton() {
    await this.RegisterButton.click();
  }

  async fillRegistrationForm(
    firstName: string,
    lastName: string,
    userName: string,
    password: string
  ) {
    await this.Reg_FirstName.fill(firstName);
    await this.Reg_LastName.fill(lastName);
    await this.Reg_UserName.fill(userName);
    await this.Reg_Password.fill(password);
    await this.clickRegisterButton();
  }

  async clickBackToLoginLink() {
    await this.backToLoginLink.click();
  }

  async createProfileForUser(
    userNameOrUser: string | RegisterUser,
    fallbackPassword = ''
  ) {
    const targetUserName =
      typeof userNameOrUser === 'string'
        ? userNameOrUser
        : userNameOrUser.userName;

    const regUser = getRegisterUserByName(targetUserName);
    const passwordToUse = regUser.password || fallbackPassword;

    if (!passwordToUse) {
      throw new Error(
        `Missing Password for "${targetUserName}" in NewRegisterusers and no fallbackPassword provided`
      );
    }

    await this.goto();
    await this.clickRegisterLink();
    await this.fillRegistrationForm(
      regUser.firstName,
      regUser.lastName,
      regUser.userName,
      passwordToUse
    );
    await this.clickRegisterLink;
  }
}