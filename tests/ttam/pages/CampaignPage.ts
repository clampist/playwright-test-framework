import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../core/BasePage';
import { testIds } from '../data/test-ids';
import { getTTAMConfig } from '../config';

/**
 * TTAM Campaign Page Object Model
 * Encapsulates TikTok Ads campaign creation page interactions
 */
export class CampaignPage extends BasePage {
  // Campaign objective selectors
  private get videoViewsObjective(): Locator {
    return this.page.getByTestId(testIds.Campaign.objective_video_views);
  }

  // Budget selectors
  private get dailyBudgetInput(): Locator {
    return this.page.getByTestId(testIds.Campaign.CBO_daily_budget).locator('input');
  }

  // Navigation selectors
  private get continueButton(): Locator {
    return this.page.getByTestId(testIds.Campaign.continue_button);
  }

  constructor(page: Page) {
    const ttamConfig = getTTAMConfig();
    super(page, ttamConfig.baseURL);
  }

  /**
   * Select video views objective
   */
  async selectVideoViewsObjective(): Promise<void> {
    await this.videoViewsObjective.click();
  }

  /**
   * Set daily budget
   */
  async setDailyBudget(amount: string): Promise<void> {
    await this.dailyBudgetInput.fill(amount);
  }

  /**
   * Click continue button
   */
  async clickContinue(): Promise<void> {
    await this.continueButton.waitFor({ state: 'visible' });
    await this.continueButton.click();
  }

  /**
   * Complete campaign setup with video views objective
   */
  async setupVideoViewsCampaign(budget: string): Promise<void> {
    await this.selectVideoViewsObjective();
    await this.page.mouse.wheel(0, 3000);
    await this.setDailyBudget(budget);
  }
}
