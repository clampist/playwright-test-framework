import { Page } from '@playwright/test';
import { CampaignPage } from '../pages/CampaignPage';
import { AdGroupPage } from '../pages/AdGroupPage';
import { CreativePage } from '../pages/CreativePage';
import { TTAMHelpers } from '../utils/ttam-helpers';
import { testIds } from '../data/test-ids';
import { getCampaignSaveEndpoint, getCreativeSaveEndpoint } from '../data/api-endpoints';

/**
 * TTAM Campaign Service
 * Encapsulates complete campaign creation business flow
 */
export class CampaignService {
  private campaignPage: CampaignPage;
  private adGroupPage: AdGroupPage;
  private creativePage: CreativePage;
  private helpers: TTAMHelpers;

  constructor(private page: Page) {
    this.campaignPage = new CampaignPage(page);
    this.adGroupPage = new AdGroupPage(page);
    this.creativePage = new CreativePage(page);
    this.helpers = new TTAMHelpers(page);
  }

  /**
   * Create complete video views campaign
   */
  async createVideoViewsCampaign(budget: string): Promise<void> {
    // Campaign setup
    await this.campaignPage.setupVideoViewsCampaign(budget);
    
    // Validate campaign API response
    await this.helpers.clickContinueAndValidate(
      testIds.Campaign.continue_button,
      getCampaignSaveEndpoint()
    );

    // AdGroup setup
    await this.adGroupPage.setupAdGroup();
    
    // Validate ad group API response
    await this.helpers.clickContinueAndValidate(
      testIds.AdGroup.continue_button,
      getCreativeSaveEndpoint()      
    );

    // Creative setup
    await this.creativePage.setupTikTokPostCreative();
  }

  /**
   * Navigate to campaign creation page
   */
  async navigateToCampaignCreation(aadvid: string): Promise<void> {
    await this.helpers.navigateToCampaignCreation(aadvid);
  }

  /**
   * Exit campaign creation flow
   */
  async exitCampaignCreation(): Promise<void> {
    await this.helpers.exitCampaignCreation();
  }

  /**
   * Complete campaign creation with cleanup
   */
  async createCampaignWithCleanup(budget: string, aadvid: string): Promise<void> {
    try {
      await this.navigateToCampaignCreation(aadvid);
      await this.createVideoViewsCampaign(budget);
      await this.exitCampaignCreation();
    } catch (error) {
      this.helpers.logTTAMInfo('Campaign creation failed', error);
      await this.exitCampaignCreation();
      throw error;
    }
  }
}
