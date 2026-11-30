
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
  await expect(categoryPage.paginationLinks.first()).toBeVisible();
  const pagesBefore = await categoryPage.countPages();

  await categoryPage.selectHandTools();
  await expect(categoryPage.handTools).toBeChecked();

  // Retry until the filtered listing has loaded and has fewer pages
  await expect
    .poll(async () => {
      const pages = await categoryPage.countPages();
      return pages > 0 && pages < pagesBefore;
    })
    .toBe(true);

  await categoryPage.goToLastPage();
  await expect(categoryPage.productNames.first()).toBeVisible();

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
