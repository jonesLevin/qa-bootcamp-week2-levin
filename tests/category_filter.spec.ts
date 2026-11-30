import { test, expect } from '@playwright/test';
import { ProductSearchPage } from '../pages/ProductSearchPage';

test('shopper can filter products by category', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    await productSearchPage.navigate();

    await productSearchPage.filterByCategory('Hammer');

    const products = productSearchPage.productNames;

    await expect(products.first()).toBeVisible();
    expect(await products.count()).toBeGreaterThan(0);
});