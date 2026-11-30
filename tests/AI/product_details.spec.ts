
import { test, expect} from "@playwright/test";

test('opens an in-stock product with an enabled add-to-cart button', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: /Combination Pliers/ }).click();

  await expect(
    page.getByRole('heading', { name: 'Combination Pliers' })
  ).toBeVisible();
  await expect(page.getByRole('button', { name: /Add to cart/i })).toBeEnabled();
});