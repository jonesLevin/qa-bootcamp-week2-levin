

import { test, expect} from "@playwright/test";
import { pathToFileURL } from 'url';
import path from 'path';

test('unfixed drill testing fixed waits', async ({ page }) => {

    const url = pathToFileURL(path.join(__dirname, 'index.html')).href;
    await page.goto(url);

    await page.locator('#save').click();

    await expect(page.locator('#status')).toHaveText('Saved');
});