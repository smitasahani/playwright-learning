import { Locator, Page } from '@playwright/test';

export class BookStorePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly bookListTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByPlaceholder(/type to search/i);
    this.searchButton = page.getByRole('button', { name: /search/i });
    this.bookListTable = page.locator('.books-wrapper table');
  }

  async goto() {
    await this.page.goto('/books', { waitUntil: 'domcontentloaded' });
    await this.bookListTable.waitFor({ state: 'visible' });
  }

  async searchBook(bookName: string) {
    await this.searchBox.fill(bookName);
    if ((await this.searchButton.count()) > 0) {
      await this.searchButton.first().click();
    }
  }

  async getBookList() {
    await this.bookListTable.waitFor({ state: 'visible' });
    const rows = this.bookListTable.locator('tbody tr');
    const rowCount = await rows.count();
    const books: string[] = [];

    for (let i = 0; i < rowCount; i++) {
      const text = (await rows.nth(i).textContent())?.trim();
      if (text) {
        books.push(text);
      }
    }

    return books;
  }

  async findBookInList(bookName: string) {
    const books = await this.getBookList();
    return books.some((book) => book.includes(bookName));
  }

  async validateBookColumnHeaders(
    expectedHeaders: string[] = ['Image', 'Title', 'Author', 'Publisher']
  ): Promise<string[]> {
    await this.bookListTable.waitFor({ state: 'visible' });
    const headerLocators = this.bookListTable.locator('thead th');
    await headerLocators.first().waitFor({ state: 'visible' });

    const actualHeaders = (await headerLocators.allTextContents())
      .map((text) => text.trim())
      .filter(Boolean);

    const missingHeaders = expectedHeaders.filter(
      (expected) =>
        !actualHeaders.some(
          (actual) => actual.toLowerCase() === expected.trim().toLowerCase()
        )
    );

    if (missingHeaders.length > 0) {
      throw new Error(
        `Missing expected column headers: [${missingHeaders.join(', ')}]. Found headers: [${actualHeaders.join(', ')}]`
      );
    }

    return actualHeaders;
  }

  async selectBook(bookName: string): Promise<void> {
    const targetTitle = bookName.trim();
    await this.bookListTable.waitFor({ state: 'visible' });
    const rows = this.bookListTable.locator('tbody tr');
    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const titleCell = row.locator('td').nth(1);
      const titleLink = titleCell.getByRole('link');

      const titleText = (
        (await titleLink.count()) > 0
          ? await titleLink.first().textContent()
          : await titleCell.textContent()
      )?.trim();

      if (titleText?.toLowerCase() === targetTitle.toLowerCase()) {
        if ((await titleLink.count()) > 0) {
          await titleLink.first().click();
        } else {
          await titleCell.click();
        }
        return;
      }
    }

    throw new Error(`Book titled "${bookName}" was not found in the book list.`);
  }
}