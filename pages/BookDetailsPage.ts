import { Locator, Page, expect } from '@playwright/test';

export interface BookDetails {
  isbn: string;
  title: string;
  subTitle: string;
  author: string;
  publisher: string;
  totalPages: string;
  description: string;
  website: string;
}

export class BookDetailsPage {
  readonly page: Page;
  readonly pageHeader: Locator;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;
  readonly backToBookStoreButton: Locator;
  readonly addToCollectionButton: Locator;

  // Book detail field value locators
  readonly isbnValue: Locator;
  readonly titleValue: Locator;
  readonly subTitleValue: Locator;
  readonly authorValue: Locator;
  readonly publisherValue: Locator;
  readonly totalPagesValue: Locator;
  readonly descriptionValue: Locator;
  readonly websiteLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeader = page.locator('.main-header');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.logoutButton = page.getByRole('button', { name: 'Log out' });
    this.backToBookStoreButton = page.getByRole('button', { name: 'Back To Book Store' });
    this.addToCollectionButton = page.getByRole('button', { name: 'Add To Your Collection' });

    // DemoQA renders each field row as a wrapper (e.g. #ISBN-wrapper) containing label + #userName-value
    this.isbnValue = page.locator('#ISBN-wrapper #userName-value');
    this.titleValue = page.locator('#title-wrapper #userName-value');
    this.subTitleValue = page.locator('#subtitle-wrapper #userName-value');
    this.authorValue = page.locator('#author-wrapper #userName-value');
    this.publisherValue = page.locator('#publisher-wrapper #userName-value');
    this.totalPagesValue = page.locator('#pages-wrapper #userName-value');
    this.descriptionValue = page.locator('#description-wrapper #userName-value');
    this.websiteLink = page.locator('#website-wrapper #userName-value');
  }

  async goto(isbn: string): Promise<void> {
    await this.page.goto(`/books?search=${isbn}`, { waitUntil: 'domcontentloaded' });
    await this.isbnValue.waitFor({ state: 'visible' });
  }

  async getBookDetails(): Promise<BookDetails> {
    await this.isbnValue.waitFor({ state: 'visible' });

    return {
      isbn: (await this.isbnValue.textContent())?.trim() ?? '',
      title: (await this.titleValue.textContent())?.trim() ?? '',
      subTitle: (await this.subTitleValue.textContent())?.trim() ?? '',
      author: (await this.authorValue.textContent())?.trim() ?? '',
      publisher: (await this.publisherValue.textContent())?.trim() ?? '',
      totalPages: (await this.totalPagesValue.textContent())?.trim() ?? '',
      description: (await this.descriptionValue.textContent())?.trim() ?? '',
      website: (await this.websiteLink.textContent())?.trim() ?? '',
    };
  }

  async verifyBookDetails(expected: Partial<BookDetails>): Promise<void> {
    if (expected.isbn !== undefined) {
      await expect(this.isbnValue).toHaveText(expected.isbn);
    }
    if (expected.title !== undefined) {
      await expect(this.titleValue).toHaveText(expected.title);
    }
    if (expected.subTitle !== undefined) {
      await expect(this.subTitleValue).toHaveText(expected.subTitle);
    }
    if (expected.author !== undefined) {
      await expect(this.authorValue).toHaveText(expected.author);
    }
    if (expected.publisher !== undefined) {
      await expect(this.publisherValue).toHaveText(expected.publisher);
    }
    if (expected.totalPages !== undefined) {
      await expect(this.totalPagesValue).toHaveText(expected.totalPages);
    }
    if (expected.description !== undefined) {
      await expect(this.descriptionValue).toContainText(expected.description);
    }
    if (expected.website !== undefined) {
      await expect(this.websiteLink).toHaveText(expected.website);
    }
  }

  async clickBackToBookStore(): Promise<void> {
    await this.backToBookStoreButton.click();
  }

  async clickAddToCollectionAndAcceptAlert(): Promise<string> {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.addToCollectionButton.click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }

  async clickWebsiteLink(): Promise<void> {
    await this.websiteLink.click();

  }

  async validateWebsiteOpensInNewWindow(): Promise<Page> {
  await this.websiteLink.waitFor({ state: 'visible' });

  const [newPage] = await Promise.all([
    this.page.waitForEvent('popup'),
    this.websiteLink.click(),
  ]);

  await newPage.waitForLoadState('domcontentloaded');
  expect(newPage).not.toBe(this.page);
  expect(newPage.url()).toContain('https://www.oreilly.com/');

  return newPage;
}

async waitForLoaded(): Promise<void> {
  await this.page.waitForURL(/\/books\?(book|search)=/i);
  await this.isbnValue.waitFor({ state: 'visible' });
}
}