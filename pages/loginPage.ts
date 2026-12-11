
import { Locator, Page } from '@playwright/test';

export class LoginPage {

readonly page: Page;
readonly newUserLink: Locator;
readonly loginButton: Locator;
readonly UserName: Locator;
readonly Password: Locator; 

  constructor(page: Page) {
    this.page = page;
    this.newUserLink = page.getByRole('link', { name: 'New User' });  
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.UserName = page.getByRole('textbox', { name: 'Username' });
    this.Password = page.getByRole('textbox', { name: 'Password' });
  }

  async goto() {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
  }

  async clickNewUserLink() {
    await this.newUserLink.click();
  } 

  async clickLogin() {
    await this.loginButton.click();
  
  }  

  async Login(userName: string, password: string) {
    await this.UserName.fill(userName);   
    await this.Password.fill(password);
    await this.clickLogin();
  } 


}

