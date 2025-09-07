import { Page, Locator, expect, ElementHandle } from '@playwright/test';

/**
 * Base Page Class - Encapsulates Playwright Core API
 * Provides unified element operations, waiting, validation methods, etc.
 * This is generic logic that contains no business-related code
 */
export class BasePage {
  protected page: Page;
  protected baseURL: string;

  constructor(page: Page, baseURL: string = 'http://localhost:3000') {
    this.page = page;
    this.baseURL = baseURL;
  }

  // ==================== Navigation Operations ====================
  
  /**
   * Navigate to specified path
   */
  async navigateTo(path: string = '/') {
    await this.page.goto(`${this.baseURL}${path}`);
    await this.waitForPageLoad();
  }

  /**
   * Wait for page to finish loading
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Refresh the page
   */
  async refresh() {
    await this.page.reload();
    await this.waitForPageLoad();
  }

  /**
   * Go back to previous page
   */
  async goBack() {
    await this.page.goBack();
    await this.waitForPageLoad();
  }

  // ==================== Element Operations ====================

  /**
   * Click an element
   */
  async click(selector: string | Locator, options?: { timeout?: number }) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator, options?.timeout);
    await locator.click();
  }

  /**
   * Double click an element
   */
  async doubleClick(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.dblclick();
  }

  /**
   * Right click an element
   */
  async rightClick(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.click({ button: 'right' });
  }

  /**
   * Fill input field
   */
  async fill(selector: string | Locator, value: string) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.fill(value);
  }

  /**
   * Simulate user typing (with delay)
   */
  async type(selector: string | Locator, text: string, delay: number = 100) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.click();
    await locator.clear();
    await locator.type(text, { delay });
  }

  /**
   * Select dropdown option
   */
  async selectOption(selector: string | Locator, value: string | string[]) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.selectOption(value);
  }

  /**
   * Check checkbox
   */
  async check(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.check();
  }

  /**
   * Uncheck checkbox
   */
  async uncheck(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.uncheck();
  }

  /**
   * Hover over element
   */
  async hover(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    await locator.hover();
  }

  // ==================== Wait Operations ====================

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string | Locator, timeout: number = 5000): Promise<Locator> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await locator.waitFor({ state: 'visible', timeout });
    return locator;
  }

  /**
   * Wait for element to disappear
   */
  async waitForElementToDisappear(selector: string | Locator, timeout: number = 5000) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Wait for network requests to complete
   */
  async waitForNetworkIdle(timeout: number = 5000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Smart wait - wait for element to appear or disappear
   */
  async smartWait(selector: string, action: 'appear' | 'disappear' = 'appear', timeout: number = 5000) {
    const locator = this.page.locator(selector);
    if (action === 'appear') {
      await this.waitForElement(locator, timeout);
    } else {
      await this.waitForElementToDisappear(locator, timeout);
    }
  }

  // ==================== Validation Operations ====================

  /**
   * Verify element is visible
   */
  async expectVisible(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toBeVisible();
  }

  /**
   * Verify element is hidden
   */
  async expectHidden(selector: string | Locator) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toBeHidden();
  }

  /**
   * Verify element text
   */
  async expectText(selector: string | Locator, expectedText: string | RegExp) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toHaveText(expectedText);
  }

  /**
   * Verify element contains text
   */
  async expectContainsText(selector: string | Locator, expectedText: string) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toContainText(expectedText);
  }

  /**
   * Verify page title
   */
  async expectTitle(expectedTitle: string | RegExp) {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  /**
   * Verify page URL
   */
  async expectURL(expectedURL: string | RegExp) {
    await expect(this.page).toHaveURL(expectedURL);
  }

  /**
   * Verify element count
   */
  async expectCount(selector: string | Locator, expectedCount: number) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toHaveCount(expectedCount);
  }

  /**
   * Verify element attribute
   */
  async expectAttribute(selector: string | Locator, attribute: string, value: string | RegExp) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(locator).toHaveAttribute(attribute, value);
  }

  // ==================== Get Information ====================

  /**
   * Get element text
   */
  async getText(selector: string | Locator): Promise<string> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    return await locator.textContent() || '';
  }

  /**
   * Get element attribute
   */
  async getAttribute(selector: string | Locator, attribute: string): Promise<string | null> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await this.waitForElement(locator);
    return await locator.getAttribute(attribute);
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get current URL
   */
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * Check if element exists
   */
  async elementExists(selector: string | Locator): Promise<boolean> {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    return await locator.count() > 0;
  }

  // ==================== Screenshot and Debug ====================

  /**
   * Take screenshot
   */
  async takeScreenshot(name: string, fullPage: boolean = true) {
    await this.page.screenshot({ 
      path: `test-results/screenshots/${name}-${Date.now()}.png`,
      fullPage 
    });
  }

  /**
   * Take element screenshot
   */
  async takeElementScreenshot(selector: string | Locator, name: string) {
    const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await locator.screenshot({ 
      path: `test-results/screenshots/${name}-${Date.now()}.png` 
    });
  }

  // ==================== Keyboard and Mouse Operations ====================

  /**
   * Press key
   */
  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  /**
   * Press key combination
   */
  async pressKeys(...keys: string[]) {
    await this.page.keyboard.press(keys.join('+'));
  }

  /**
   * Drag and drop operation
   */
  async dragAndDrop(source: string | Locator, target: string | Locator) {
    const sourceLocator = typeof source === 'string' ? this.page.locator(source) : source;
    const targetLocator = typeof target === 'string' ? this.page.locator(target) : target;
    
    await this.waitForElement(sourceLocator);
    await this.waitForElement(targetLocator);
    await sourceLocator.dragTo(targetLocator);
  }

  // ==================== Page Context ====================

  /**
   * Get page instance
   */
  getPage(): Page {
    return this.page;
  }

  /**
   * Get element locator
   */
  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }
}
