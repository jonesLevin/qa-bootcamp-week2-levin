
import { Page, Locator } from '@playwright/test';

export class ProductSearchPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly productNames: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.locator('[data-test="search-query"]');
        this.searchButton = page.locator('[data-test="search-submit"]');
        this.productNames = page.locator('[data-test="product-name"]');
    }

    async navigate() {
        await this.page.goto('/');
    }

    async searchForProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async getResults() {
        return this.page.locator('[data-test="search_completed"]');
    }

   
    async filterByCategory(categoryName: string) {
        const categoryFilter = this.page
            .locator('.checkbox')
            .filter({ hasText: categoryName });

        const count = await categoryFilter.count();

        console.log(`Matching category elements: ${count}`);

        for (let i = 0; i < count; i++) {
            console.log(
                `Match ${i + 1}:`,
                await categoryFilter.nth(i).evaluate(element => element.outerHTML)
            );
        }

        await categoryFilter.last().click();
    }

}

// import { Page, Locator } from '@playwright/test';

// export class ProductSearchPage {
//     readonly page: Page;
//     readonly searchInput: Locator;
//     readonly searchButton: Locator;
//     readonly productNames: Locator;

//     constructor(page: Page) {
//         this.page = page;
//         this.searchInput = page.locator('[data-test="search-query"]');
//         this.searchButton = page.locator('[data-test="search-submit"]');
//         this.productNames = page.locator('[data-test="product-name"]');
//     }

//     async navigate() {
//         await this.page.goto('/');
//     }

//     async searchForProduct(productName: string) {
//         await this.searchInput.fill(productName);
//         await this.searchButton.click();
//     }

//     async getResults() {
//         return this.page.locator('[data-test="search_completed"]');
//     }

//     async filterByCategory(categoryName: string) {
//         const categoryFilter = this.page.locator('.checkbox')
//             .filter({ hasText: categoryName });

//         await categoryFilter.click();
//     }
// }
