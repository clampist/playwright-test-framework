import { Page } from '@playwright/test';
import { CampaignService } from '../services/CampaignService';
import { TTAMHelpers } from '../utils/ttam-helpers';
import { getAadvid } from '../config';

/**
 * TTAM Domain Specific Language
 * Provides high-level, business-oriented test methods for TikTok Ads testing
 * Supports both regular page and CDP fixtures
 */
export class TTAMDSL {
  private campaignService: CampaignService;
  private helpers: TTAMHelpers;

  constructor(page: Page) {
    this.campaignService = new CampaignService(page);
    this.helpers = new TTAMHelpers(page);
  }

  /**
   * Create a video views campaign with specified budget
   */
  async createVideoViewsCampaign(budget: string, aadvid: string): Promise<void> {
    this.helpers.logTTAMInfo(`Creating video views campaign with budget: ${budget}`);
    await this.campaignService.createCampaignWithCleanup(budget, aadvid);
  }

  /**
   * Navigate to TikTok Ads platform
   */
  async navigateToTikTokAds(): Promise<void> {
    this.helpers.logTTAMInfo('Navigating to TikTok Ads platform');
    const aadvid = getAadvid();
    await this.helpers.navigateToCampaignCreation(aadvid);
  }

  /**
   * Exit current campaign creation flow
   */
  async exitCampaignCreation(): Promise<void> {
    this.helpers.logTTAMInfo('Exiting campaign creation flow');
    await this.helpers.exitCampaignCreation();
  }

  /**
   * Validate API response for TikTok Ads operations
   */
  async validateTikTokAdsAPI(apiEndpoint: string): Promise<any> {
    this.helpers.logTTAMInfo(`Validating API response for: ${apiEndpoint}`);
    return await this.helpers.validateApiResponse(apiEndpoint);
  }

  /**
   * Take screenshot for TTAM testing
   */
  async captureTTAMScreenshot(testName: string): Promise<void> {
    this.helpers.logTTAMInfo(`Capturing screenshot for: ${testName}`);
    await this.helpers.takeTTAMScreenshot(testName);
  }

  /**
   * Handle TTAM-specific error scenarios
   */
  async handleTTAMError(errorType: string): Promise<void> {
    this.helpers.logTTAMInfo(`Handling TTAM error: ${errorType}`);
    await this.helpers.handleTTAMError(errorType);
  }

  /**
   * Complete campaign creation workflow
   */
  async completeCampaignWorkflow(budget: string, aadvid: string): Promise<void> {
    this.helpers.logTTAMInfo('Starting complete campaign workflow');
    
    try {
      await this.navigateToTikTokAds();
      await this.createVideoViewsCampaign(budget, aadvid);
      this.helpers.logTTAMInfo('Campaign workflow completed successfully');
    } catch (error) {
      this.helpers.logTTAMInfo('Campaign workflow failed', error);
      await this.exitCampaignCreation();
      throw error;
    }
  }
}
