export class level1 {
    constructor(page){
        this.page = page;
        // this.email = page.fill('input[name="email"]');
        this.email = page.locator('input[name="email"]');
        this.password = page.locator('input[name="password"]');
        this.buttonLogin = page.locator('button span:text("SIGN IN');
    }

    async goto() {
        await this.page.goto('https://demo.evershop.io/login');
    }

    async login(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.buttonLogin.click();

    }
}