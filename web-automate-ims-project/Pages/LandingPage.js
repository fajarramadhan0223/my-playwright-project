class LandingPage {
  constructor(page) {
    this.page = page;
    this.loginForm = page.locator('//main/div[1]');
    this.inputEmail = page.locator('#email');
    this.inputPassword = page.locator('#password');
    this.btnMasuk = page.getByRole('button', { name: 'Log in' });
  }

  fillEmail = async (email) => {
    await this.inputEmail.fill(email);
  };
  fillPassword = async (password) => {
    await this.inputPassword.fill(password);
  };
  clickMasuk = async () => {
    await this.btnMasuk.click();
  };
}

module.exports = LandingPage;
