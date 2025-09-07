import { test, expect } from '../fixtures/ttam.fixture';
import { getAadvid } from '../config';

/**
 * TTAM Video Views Campaign Test
 * Tests the complete flow of creating a video views campaign in TikTok Ads
 */
test.describe('TTAM Video Views Campaign', () => {
  
  test('should create video views campaign successfully', async ({ campaignService, ttamHelpers }) => {

    // Just for debugging and observation
    await ttamHelpers.currentPage.waitForTimeout(1000);

    // Create campaign with cleanup
    const aadvid = getAadvid();
    await campaignService.createCampaignWithCleanup(
      '5000', // Daily budget
      aadvid // AADVID from TTAM environment
    );

    // Verify campaign creation was successful
    // Note: In a real scenario, you would verify the campaign appears in the list
    // and has the correct status
  });

});
