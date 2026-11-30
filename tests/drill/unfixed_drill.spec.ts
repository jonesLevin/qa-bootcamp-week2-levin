
import { test, expect} from "@playwright/test";
import { pathToFileURL } from 'url';
import path from 'path';

test('unfixed drill testing fixed waits', async ({ page }) => {

    const url = pathToFileURL(path.join(__dirname, 'index.html')).href;
    await page.goto(url);

    await page.locator('#save').click();

    // Fix a wait
    await page.waitForTimeout(500);

    const message = await page.locator('#status').textContent();

    expect(message).toBe('Saved');
});