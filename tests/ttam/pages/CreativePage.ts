import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../core/BasePage';
import { testIds } from '../data/test-ids';
import { getTTAMConfig } from '../config';

/**
 * TTAM Creative Page Object Model
 * Encapsulates TikTok Ads creative creation page interactions
 */
export class CreativePage extends BasePage {
  // Creative selectors
  private get addTikTokPostButton(): Locator {
    return this.page.getByTestId(testIds.Creative.add_tiktok_post);
  }

  private get firstLibraryItem(): Locator {
    return this.page.getByTestId(testIds.Creative.library_item_0).locator('label[role="checkbox"]');
  }

  private get libraryConfirmButton(): Locator {
    return this.page.getByTestId(testIds.Creative.library_confirm);
  }

  private get publishAllButton(): Locator {
    return this.page.getByTestId(testIds.Creative.publish_all).getByText('Publish all');
  }

  constructor(page: Page) {
    const ttamConfig = getTTAMConfig();
    super(page, ttamConfig.baseURL);
  }

  /**
   * Add TikTok post to creative
   */
  async addTikTokPost(): Promise<void> {
    await this.addTikTokPostButton.click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Select first video from library
   */
  async selectFirstVideo(): Promise<void> {
    await this.page.mouse.wheel(0, 3000);
    await this.firstLibraryItem.click();
    await this.libraryConfirmButton.click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Publish all creatives
   */
  async publishAll(): Promise<void> {
    await this.publishAllButton.click();
    await this.page.waitForLoadState('load');
  }

  /**
   * Complete creative setup with TikTok post
   */
  async setupTikTokPostCreative(): Promise<void> {
    await this.addTikTokPost();
    await this.selectFirstVideo();
    await this.publishAll();
  }
}
