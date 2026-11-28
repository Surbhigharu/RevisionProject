import {test , expect} from '@playwright/test'
import Login from './Login'
import fs from 'fs';
import path from 'path';

const jsonPath = path.resolve(__dirname, 'TestData/data.json');
const logincredentials :any = JSON.parse(fs.readFileSync(jsonPath,'utf-8'))

for (const {email,password} of logincredentials)
{

test(`loginScenario ${email}`,async ({page}) => {
    await page.goto('/');
   
const login = new Login(page);
await login.loginfs(email,password)

await expect(page).toHaveURL(/inventory/);
//await page.pause();
})
}