import { test as base, Page } from '@playwright/test';
import { BasePage } from '@your-org/playwright-test-core';

// Extend test types with authentication state
export type AuthFixtures = {
  authenticatedPage: Page;
  adminPage: Page;
  userPage: Page;
};

// Base test with authentication fixtures
export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Setup authenticated page
    const basePage = new BasePage(page);
    
    // Navigate to login page
    await basePage.navigateTo('/login');
    
    // Login with default credentials
    // This is a placeholder - teams should implement their own login logic
    // await loginPage.login('default-user', 'default-password');
    
    await use(page);
  },

  adminPage: async ({ page }, use) => {
    // Setup admin page
    const basePage = new BasePage(page);
    
    // Navigate to login page
    await basePage.navigateTo('/login');
    
    // Login as admin
    // This is a placeholder - teams should implement their own admin login logic
    // await loginPage.login('admin', 'admin-password');
    
    await use(page);
  },

  userPage: async ({ page }, use) => {
    // Setup regular user page
    const basePage = new BasePage(page);
    
    // Navigate to login page
    await basePage.navigateTo('/login');
    
    // Login as regular user
    // This is a placeholder - teams should implement their own user login logic
    // await loginPage.login('user', 'user-password');
    
    await use(page);
  }
});

export { expect } from '@playwright/test';
