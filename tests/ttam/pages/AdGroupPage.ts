import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../core/BasePage';
import { testIds } from '../data/test-ids';
import { getTTAMConfig } from '../config';

/**
 * TTAM AdGroup Page Object Model
 * Encapsulates TikTok Ads ad group creation page interactions
 */
export class AdGroupPage extends BasePage {
  // Navigation selectors
  private get continueButton(): Locator {
    return this.page.getByTestId(testIds.AdGroup.continue_button);
  }

  constructor(page: Page) {
    const ttamConfig = getTTAMConfig();
    super(page, ttamConfig.baseURL);
  }

  /**
   * Click continue button to proceed to creative page
   */
  async clickContinue(): Promise<void> {
    await this.continueButton.waitFor({ state: 'visible' });
    await this.continueButton.click();
  }

  /**
   * Complete ad group setup (placeholder for future ad group configurations)
   */
  async setupAdGroup(): Promise<void> {
    // Add ad group specific configurations here    
  }
}
