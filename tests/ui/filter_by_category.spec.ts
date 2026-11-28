import { test, expect } from '@playwright/test';

const subcategories = [
  'Hammer',
  'Hand Saw',
  'Wrench',
  'Screwdriver',
  'Pliers',
  'Chisels',
  'Measures',
];

// Test runs before every test starts
test.beforeEach(async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com');
});

// Numbered page links. Since we have previous and next in the pagination we subtract 2
async function countPages(page) {
  const links = await page.locator('.pagination .page-link').count();
  return links - 2;
}

test('checking Hand Tools also checks the 7 subcategories', async ({ page }) => {
  await page.locator('[data-test="category-01M8HRF8F7NKY2WPR1S4P42HVE"]').check();

  await expect(page.getByLabel('Hand Tools', { exact: true })).toBeChecked();

  for (const name of subcategories) {
    await expect(page.getByLabel(name, { exact: true })).toBeChecked();
  }
});


test('last page of Hand Tools is different from the last page of the full list', async ({
  page,
}) => {
  // Go to the last page of the unfiltered list and remember its first product
  let pages = await countPages(page);
  await page.locator('.pagination .page-link').nth(pages).click();
  const unfilteredFirst = await page.locator('[data-test="product-name"]').first().textContent();

  // Start again and apply the filter
  await page.goto('https://practicesoftwaretesting.com');
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
  const pagesBefore = await countPages(page);
  await page.getByLabel('Hand Tools', { exact: true }).check();
  await expect(page.locator('.pagination .page-link')).not.toHaveCount(pagesBefore + 2);

  // Go to the last page of the filtered list
  pages = await countPages(page);
  await page.locator('.pagination .page-link').nth(pages).click();

  // Products are shown and they are not the same as the unfiltered last page
  const products = page.locator('[data-test="product-name"]');
  await expect(products.first()).toBeVisible();
  await expect(products.first()).not.toHaveText(unfilteredFirst!.trim());

  // The last page can have 1-9 items (9 per page)
  const count = await products.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(9);
});

test('unticking Hand Tools clears the subcategories', async ({ page }) => {
  const handTools = page.getByLabel('Hand Tools', { exact: true });

  await handTools.check();
  await expect(page.getByLabel('Hammer', { exact: true })).toBeChecked();

  await handTools.uncheck();

  await expect(handTools).not.toBeChecked();
  for (const name of subcategories) {
    await expect(page.getByLabel(name, { exact: true })).not.toBeChecked();
  }
});