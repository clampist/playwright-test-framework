import { test as base, Page } from '@playwright/test';
import { BasePage } from '../../../core/BasePage';
import { CampaignService } from '../services/CampaignService';
import { TTAMHelpers } from '../utils/ttam-helpers';
import { getTTAMBaseURL } from '../config/env';
import { test as cdpTest } from './cdp.fixture';

// Extend test types with TTAM-specific fixtures
export type TTAMFixtures = {
  ttamPage: Page;
  campaignService: CampaignService;
  ttamHelpers: TTAMHelpers;
};

// Base test with TTAM fixtures (using CDP by default)
export const test = cdpTest.extend<TTAMFixtures>({
  ttamPage: async ({ cdpPage }, use) => {
    // Setup TTAM page with base functionality using CDP page
    // Note: Navigation is handled by individual tests or services as needed
    await use(cdpPage);
  },

  campaignService: async ({ cdpPage }, use) => {
    // Setup campaign service with CDP page
    const campaignService = new CampaignService(cdpPage);
    
    await use(campaignService);
  },

  ttamHelpers: async ({ cdpPage }, use) => {
    // Setup TTAM helpers with CDP page
    const ttamHelpers = new TTAMHelpers(cdpPage);
    
    await use(ttamHelpers);
  }
});

export { expect } from '@playwright/test';
