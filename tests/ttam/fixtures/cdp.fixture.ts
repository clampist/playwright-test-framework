import { test as base, Page } from '@playwright/test';
import { TTAMHelpers } from '../utils/ttam-helpers';

// Define the types for our custom fixtures
type CDPFixtures = {
  cdpPage: Page;
  cdpHelpers: TTAMHelpers;
};

// Extend the base test with CDP fixtures
export const test = base.extend<CDPFixtures>({
  // CDP Page fixture
  cdpPage: async ({}, use) => {
    const helpers = new TTAMHelpers(null as any);
    const browser = await helpers.connectToExistingBrowser();
    const context = browser.contexts()[0];
    const page = await context.newPage();
    
    // Use the CDP page
    await use(page);
    
    // Cleanup
    await page.close();
  },

  // CDP Helpers fixture
  cdpHelpers: async ({ cdpPage }, use) => {
    const helpers = new TTAMHelpers(cdpPage);
    await use(helpers);
  },
});

export { expect } from '@playwright/test';
