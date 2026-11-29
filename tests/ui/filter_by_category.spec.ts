
import { test, expect } from '@playwright/test';
import { CategoryFilterPage } from '../../pages/CategoryFilterPage';

let categoryPage: CategoryFilterPage;

test.beforeEach(async ({ page }) => {
  categoryPage = new CategoryFilterPage(page);
  await categoryPage.navigate();
});

test('checking Hand Tools also checks the 7 subcategories', async ({ page }) => {
  await categoryPage.selectHandTools();

  await expect(categoryPage.handTools).toBeChecked();

  for (const name of categoryPage.subcategories) {
    await expect(categoryPage.getSubcategory(name)).toBeChecked();
  }
});

test('Hand Tools filter reduces the product listing', async () => {
  // Count pages in the unfiltered listing
  const pagesBefore = await categoryPage.countPages();

  // Apply Hand Tools filter
  await categoryPage.selectHandTools();

  await expect(categoryPage.handTools).toBeChecked();

  // Count pages after filtering
  const pagesAfter = await categoryPage.countPages();

  // Filtering should reduce the number of pages
  expect(pagesAfter).toBeLessThan(pagesBefore);

  // Navigate to the last page of filtered results
  await categoryPage.goToLastPage();

  // Verify products are displayed
  await expect(categoryPage.productNames.first()).toBeVisible();

  // Verify last page contains 1–9 products
  const count = await categoryPage.getProductCount();

  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(9);
});

test('unchecking Hand Tools clears all subcategories', async ({ page }) => {
  await categoryPage.selectHandTools();

  await expect(categoryPage.getSubcategory('Hammer')).toBeChecked();

  await categoryPage.unselectHandTools();

  await expect(categoryPage.handTools).not.toBeChecked();

  // Verify that all subcategories are unchecked
  for (const name of categoryPage.subcategories) {
    await expect(categoryPage.getSubcategory(name)).not.toBeChecked();
  }
});
