import { test, expect } from '@playwright/test';
import { ProductSearchPage } from '../pages/ProductSearchPage';

test('shopper can add one Hammer to the cart', async ({ page }) => {
    const productSearchPage = new ProductSearchPage(page);

    await productSearchPage.navigate();
    await productSearchPage.searchForProduct('Hammer');

    await expect(page.getByText("6 products found for 'Hammer'", { exact: true })).toBeVisible();

    await page.getByRole('link', { name: /^Hammer Compare Hammer/ }).click();

    await expect(page.getByRole('heading', { name: 'Hammer', exact: true })).toBeVisible();
    await expect(page.getByText('$12.58', { exact: true })).toBeVisible();
    await expect(page.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('1');

    await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
    await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.');

    await page.getByRole('link', { name: 'cart' }).click();

    const hammerRow = page.getByRole('row').filter({
        has: page.getByRole('cell', { name: 'Hammer', exact: true }),
    });

    await expect(hammerRow).toBeVisible();
    await expect(hammerRow.getByRole('spinbutton', { name: 'Quantity for Hammer' })).toHaveValue('1');
    await expect(hammerRow.getByRole('cell').nth(2)).toHaveText('$12.58');
    await expect(hammerRow.getByRole('cell').nth(3)).toHaveText('$12.58');
    await expect(page.getByRole('row').filter({ hasText: /^Total/ }).getByRole('cell').nth(3)).toHaveText('$12.58');
});
