import { type Locator, type Page ,expect} from '@playwright/test';

export class ProductsPage {
   constructor(private readonly page: Page) {}
    

   private item_filter() {
   return this.page.getByLabel('Select the department you');
    }

    
    private get go_button() {
    return this.page.getByRole('button', { name: 'Go', exact: true });
    }

    private get laptops_link() {
    return this.page.getByRole('link', { name: 'Laptops', exact: true });
    } 

    private get dell_link() {
    return this.page.getByRole('checkbox', { name: 'Dell Dell', exact: true });
    } 

    private get results_heading() {
    return this.page.getByRole('heading', { name: 'Results', exact: true });
    } 

    private get search_input() {
     return this.page.getByPlaceholder('Search Amazon.in');
     }

    private get search_button() {
     return this.page.locator('#nav-search-submit-button');
     }

    private get search_results() {
     return this.page.locator('[data-component-type="s-search-result"]');
     }

    private get add_to_cart_button1() {

    return this.page.locator('#a-autoid-1').getByRole('button', { name: 'Add to cart' });
    }
  

   async filterByCategory(category: string) 
   {
    await this.item_filter().selectOption(category);
    await this.go_button.click();
    await expect(this.page.getByRole('heading', { name: 'Computers & Accessories' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Laptops' })).toBeVisible();
  
    await this.laptops_link.click();
    await this.dell_link.click();
    await expect(this.results_heading).toBeVisible();
    await this.add_to_cart_button1.click();
    
   }

   async searchProduct(productName: string) {
    await this.search_input.fill(productName);
    await this.search_button.click();
    await expect(this.page).toHaveURL(/\/s\?k=/);
    await expect(this.search_results.first()).toBeVisible();
   }
  
  }

 
