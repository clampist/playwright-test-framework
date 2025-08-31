import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../core/BasePage';

/**
 * Login Page Object Model
 * Demonstrates unified Locator encapsulation and semantic operations
 */
export class LoginPage extends BasePage {
  // ==================== Page Element Locators ====================
  
  // Use semantic getter methods to avoid hardcoded selectors
  get usernameInput(): Locator {
    return this.page.locator('[data-testid="username-input"]');
  }

  get passwordInput(): Locator {
    return this.page.locator('[data-testid="password-input"]');
  }

  get loginButton(): Locator {
    return this.page.locator('[data-testid="login-button"]');
  }

  get rememberMeCheckbox(): Locator {
    return this.page.locator('[data-testid="remember-me"]');
  }

  get forgotPasswordLink(): Locator {
    return this.page.locator('[data-testid="forgot-password"]');
  }

  get registerLink(): Locator {
    return this.page.locator('[data-testid="register-link"]');
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-testid="error-message"]');
  }

  get successMessage(): Locator {
    return this.page.locator('[data-testid="success-message"]');
  }

  get loginForm(): Locator {
    return this.page.locator('[data-testid="login-form"]');
  }

  get pageTitle(): Locator {
    return this.page.locator('h1');
  }

  constructor(page: Page) {
    super(page);
  }

  // ==================== Page Operations ====================

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    await this.navigateTo('/login');
    await this.waitForLoginForm();
  }

  /**
   * Wait for login form to load
   */
  async waitForLoginForm() {
    await this.waitForElement(this.loginForm);
  }

  /**
   * Enter username
   */
  async enterUsername(username: string) {
    await this.fill(this.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string) {
    await this.fill(this.passwordInput, password);
  }

  /**
   * Check remember me
   */
  async checkRememberMe() {
    await this.check(this.rememberMeCheckbox);
  }

  /**
   * Uncheck remember me
   */
  async uncheckRememberMe() {
    await this.uncheck(this.rememberMeCheckbox);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.click(this.loginButton);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    await this.click(this.forgotPasswordLink);
  }

  /**
   * Click register link
   */
  async clickRegisterLink() {
    await this.click(this.registerLink);
  }

  // ==================== Business Operations ====================

  /**
   * Perform login operation
   */
  async login(username: string, password: string, rememberMe: boolean = false) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    
    if (rememberMe) {
      await this.checkRememberMe();
    }
    
    await this.clickLoginButton();
  }

  /**
   * Quick login (without waiting for result)
   */
  async quickLogin(username: string, password: string) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  /**
   * Clear form
   */
  async clearForm() {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
    await this.uncheck(this.rememberMeCheckbox);
  }

  // ==================== Verification Operations ====================

  /**
   * Verify login form is visible
   */
  async verifyLoginFormVisible() {
    await this.expectVisible(this.loginForm);
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessage(message: string) {
    await this.expectVisible(this.errorMessage);
    await this.expectContainsText(this.errorMessage, message);
  }

  /**
   * Verify success message is displayed
   */
  async verifySuccessMessage(message: string) {
    await this.expectVisible(this.successMessage);
    await this.expectContainsText(this.successMessage, message);
  }

  /**
   * Verify page title
   */
  async verifyPageTitle(expectedTitle: string) {
    await this.expectText(this.pageTitle, expectedTitle);
  }

  /**
   * Verify form is empty
   */
  async verifyFormIsEmpty() {
    await this.expectText(this.usernameInput, '');
    await this.expectText(this.passwordInput, '');
  }

  /**
   * Verify remember me checkbox state
   */
  async verifyRememberMeChecked(shouldBeChecked: boolean) {
    if (shouldBeChecked) {
      await this.expectAttribute(this.rememberMeCheckbox, 'checked', 'true');
    } else {
      await this.expectAttribute(this.rememberMeCheckbox, 'checked', null);
    }
  }

  // ==================== Get Information ====================

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Get success message text
   */
  async getSuccessMessage(): Promise<string> {
    return await this.getText(this.successMessage);
  }

  /**
   * Get username input value
   */
  async getUsernameValue(): Promise<string> {
    return await this.getAttribute(this.usernameInput, 'value') || '';
  }

  /**
   * Get password input value
   */
  async getPasswordValue(): Promise<string> {
    return await this.getAttribute(this.passwordInput, 'value') || '';
  }

  /**
   * Check if on login page
   */
  async isOnLoginPage(): Promise<boolean> {
    const currentURL = await this.getCurrentURL();
    return currentURL.includes('/login');
  }

  // ==================== Debug and Screenshots ====================

  /**
   * Take login page screenshot
   */
  async takeLoginPageScreenshot(name: string = 'login-page') {
    await this.takeScreenshot(name);
  }

  /**
   * Take error message screenshot
   */
  async takeErrorMessageScreenshot(name: string = 'login-error') {
    await this.takeElementScreenshot(this.errorMessage, name);
  }
}
