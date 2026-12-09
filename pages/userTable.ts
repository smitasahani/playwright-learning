import { type Page ,expect} from '@playwright/test';

export class UsersTableComponent {

constructor(private readonly page: Page) {}

private get rows() {
return this.page.getByRole('row');}


async editUserByEmail(email: string) {
const targetRow = this.rows.filter({ hasText: email });
await expect(targetRow.getByText(email)).toBeVisible();
await targetRow.getByRole('button', { name: 'Edit' }).click();
 }   
 
}

