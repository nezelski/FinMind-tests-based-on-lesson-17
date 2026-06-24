import {test, expect} from "@playwright/test";
import { USERNAME, URL, PASSWORD} from "../../config/env-data";

test ('start page tests', async ( {page}) => {
    await page.goto(URL);
    await page.waitForLoadState('load')
    await expect(page.locator('.authorization-page__logo')).toBeVisible()
})