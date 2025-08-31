import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../core/BasePage';

export class HomePage extends BasePage {
  // Page element locators
  readonly header: Locator;
  readonly navigation: Locator;
  readonly mainContent: Locator;
  readonly footer: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize page elements
    this.header = page.locator('header');
    this.navigation = page.locator('nav');
    this.mainContent = page.locator('main');
    this.footer = page.locator('footer');
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.searchButton = page.locator('[data-testid="search-button"]');
  }

  /**
   * Navigate to home page
   */
  async navigateToHome() {
    await this.navigateTo('/');
    await this.waitForPageLoad();
  }

  /**
   * Perform search
   */
  async search(query: string) {
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  /**
   * Click navigation link
   */
  async clickNavigationLink(linkText: string) {
    const link = this.page.locator(`nav a:has-text("${linkText}")`);
    await this.click(link);
  }

  /**
   * Verify page basic structure
   */
  async verifyPageStructure() {
    await this.header.waitFor({ state: 'visible' });
    await this.navigation.waitFor({ state: 'visible' });
    await this.mainContent.waitFor({ state: 'visible' });
    await this.footer.waitFor({ state: 'visible' });
  }

  /**
   * Get page content text
   */
  async getMainContentText(): Promise<string> {
    return await this.mainContent.textContent() || '';
  }
}
