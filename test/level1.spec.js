// const { test, expect } = require('@playwright/test')

// test('login dengan akun valid', async({page}) =>{
// await page.goto('https://demo.evershop.io/');
// await expect(page.locator('h1')).toHaveText('Your Heading Here');
// // await page.screenshot({path:'level1homepage.png'})
// await page.click('a[href="https://demo.evershop.io/account/login"]');
// await page.waitForURL('**/login');
// // await expect(page).toHaveURL('/login')
// await expect(page.locator('h1')).toHaveText('Login');
// // await page.screenshot({path:'level1loginpage.png'})
// await page.fill('input[name="email"]', 'test12321@gmail.com');
// await page.fill('input[name="password"]', '@Test123');
// await page.click('button span:text("SIGN IN")')
// await page.waitForSelector('text=Invalid email or password', { timeout: 10000 });
// await expect(page.getByText('Invalid email or password')).toBeVisible();
// // await page.screenshot({path:'level1invalidlogin.png'})
// })

import {test, expect} from "@playwright/test";
import {level1} from '../test/level1.js'

test ('sukses login', async({page}) => {
    const login = new level1(page);
    await login.goto();
    await login.login ('test12321@gmail.com', '@Test123')
    await page.waitForSelector('text=Invalid email or password', { timeout: 10000 });
    await expect(page.getByText('Invalid email or password')).toBeVisible();
})

