import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../core/BasePage';
import { getCampaignCreationUrl, getTTAMConfig } from '../config';
import { testIds } from '../data/test-ids';
import { getCdpUrl } from '../data/debug-config';

/**
 * TTAM team-specific helper functions
 * Contains utility functions specific to TikTok Ads testing needs
 */
export class TTAMHelpers {
  private basePage: BasePage;

  constructor(private page: Page) {
    const ttamConfig = getTTAMConfig();
    this.basePage = new BasePage(page, ttamConfig.baseURL);
  }

  /**
   * Get the current page instance
   */
  get currentPage(): Page {
    return this.page;
  }

  /**
   * Validate API response for TikTok Ads
   */
  async validateApiResponse(urlKeyword: string): Promise<any> {
    const [response] = await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes(urlKeyword) && resp.status() === 200
      ),
    ]);
    const json = await response.json();
    
    if (json.msg !== 'success') {
      throw new Error('API return failed!');
    }
    return json;
  }

  /**
   * Exit campaign creation flow
   */
  async exitCampaignCreation(): Promise<void> {
    // Use more precise selector to locate close button
    try {
      await this.page.locator('svg.arcou-icon.arcou-icon-close').click();
    } catch (error) {
      await this.page.locator('span[role="button"][aria-label="Close"]').click();
    }
    
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(3000);
    
    // Wait and click "Not now" button
    try {
      await this.page.getByRole('button', { name: 'Not now' }).click();
    } catch (error) {
      // Button may not exist, continue execution
    }

    // Wait and click Campaign menu
    try {
      await this.page.locator('.menu-title-container .menu-title:has-text("Campaign")').click();
    } catch (error) {
      try {
        await this.page.locator(`[data-testid="${testIds.Campaign.menu_fallback}"]`).click();
      } catch (error2) {
        await this.page.locator('.menu-title:has-text("Campaign")').click();
      }
    }
    
    // Wait and click Exit button
    try {
      await this.page.locator('.exit-error-dialog-footer').getByRole('button', { name: /^Exit$/ }).click();
    } catch (error) {
      await this.page.locator('button:has-text("Exit")').click();
    }
    
    await this.page.waitForLoadState('load');
  }

  /**
   * Connect to existing browser via CDP
   */
  async connectToExistingBrowser(cdpUrl: string = getCdpUrl()): Promise<any> {
    const { chromium } = require('playwright');
    const browser = await chromium.connectOverCDP(cdpUrl);
    return browser;
  }

  /**
   * Navigate to campaign creation page
   */
  async navigateToCampaignCreation(aadvid: string): Promise<void> {
    const ttamConfig = getTTAMConfig();
    const path = `${ttamConfig.campaignCreationPath}?aadvid=${aadvid}`;
    await this.basePage.navigateTo(path);
  }

  /**
   * Wait for TikTok Ads page to load completely
   */
  async waitForTikTokAdsLoad(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(1000);
  }

  /**
   * Scroll down by specified amount
   */
  async scrollDown(pixels: number = 3000): Promise<void> {
    await this.page.mouse.wheel(0, pixels);
  }

  /**
   * Fill daily budget input
   */
  async fillDailyBudget(amount: string): Promise<void> {
    const budgetInput = this.page.locator(`[data-testid="${testIds.Campaign.CBO_daily_budget}"] input`);
    await budgetInput.fill(amount);
  }

  /**
   * Click continue button and validate API response
   */
  async clickContinueAndValidate(testId: string, apiKeyword: string): Promise<void> {
    const continueButton = this.page.getByTestId(testId);
    await continueButton.waitFor({ state: 'visible' });
    
    await Promise.all([
      this.validateApiResponse(apiKeyword),
      continueButton.click()
    ]);
    
    await this.page.waitForLoadState('load');
  }

  /**
   * Add TikTok post to creative
   */
  async addTikTokPost(): Promise<void> {
    await this.page.getByTestId(testIds.Creative.add_tiktok_post).click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Select first video from library
   */
  async selectFirstVideo(): Promise<void> {
    await this.scrollDown(3000);
    await this.page.getByTestId(testIds.Creative.library_item_0).locator('label[role="checkbox"]').click();
    await this.page.getByTestId(testIds.Creative.library_confirm).click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Publish all creatives
   */
  async publishAllCreatives(): Promise<void> {
    await this.page.getByTestId(testIds.Creative.publish_all).getByText('Publish all').click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Take TTAM-specific screenshot
   */
  async takeTTAMScreenshot(name: string): Promise<void> {
    await this.basePage.takeScreenshot(`ttam-${name}-${Date.now()}`);
  }

  /**
   * Log TTAM-specific information
   */
  logTTAMInfo(message: string, data?: any): void {
    console.log(`[TTAM] ${message}`, data || '');
  }

  /**
   * Handle TTAM-specific error scenarios
   */
  async handleTTAMError(errorType: string): Promise<void> {
    switch (errorType) {
      case 'campaign_creation_failed':
        await this.exitCampaignCreation();
        break;
      case 'api_timeout':
        await this.page.reload();
        await this.waitForTikTokAdsLoad();
        break;
      case 'element_not_found':
        await this.page.waitForTimeout(2000);
        break;
      default:
        this.logTTAMInfo(`Unknown error type: ${errorType}`);
    }
  }
}
