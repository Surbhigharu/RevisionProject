import {type Page, type Locator} from '@playwright/test'

export default class Login{
readonly page : Page;
readonly username:Locator;
readonly password : Locator;
readonly loginButton :Locator;

constructor (page:Page)
{

    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.getByRole('button', {name : 'Login' });

}

async loginfs (username :string, password: string) {
await this.username.fill(username);
 await  this.password.fill(password);
await this.loginButton.click();
    
}
} 