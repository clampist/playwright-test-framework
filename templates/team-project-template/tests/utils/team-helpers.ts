import { Page, Locator } from '@playwright/test';
import { BasePage } from '@your-org/playwright-test-core';

/**
 * Team-specific helper functions
 * Contains utility functions specific to the team's testing needs
 */
export class TeamHelpers {
  private basePage: BasePage;

  constructor(private page: Page) {
    this.basePage = new BasePage(page);
  }

  /**
   * Wait for team-specific loading indicator
   */
  async waitForTeamLoading() {
    await this.page.waitForSelector('[data-testid="team-loading"]', { state: 'hidden' });
  }

  /**
   * Check if team-specific feature is enabled
   */
  async isTeamFeatureEnabled(featureName: string): Promise<boolean> {
    const featureFlag = await this.page.locator(`[data-feature="${featureName}"]`);
    return await featureFlag.isVisible();
  }

  /**
   * Get team-specific user context
   */
  async getTeamUserContext(): Promise<any> {
    return await this.page.evaluate(() => {
      // This is a placeholder - teams should implement their own user context logic
      return {
        teamId: 'team-123',
        userId: 'user-456',
        permissions: ['read', 'write']
      };
    });
  }

  /**
   * Navigate to team-specific dashboard
   */
  async navigateToTeamDashboard() {
    await this.basePage.navigateTo('/team-dashboard');
    await this.waitForTeamLoading();
  }

  /**
   * Verify team-specific page elements
   */
  async verifyTeamPageElements() {
    await this.basePage.expectVisible('[data-testid="team-header"]');
    await this.basePage.expectVisible('[data-testid="team-navigation"]');
    await this.basePage.expectVisible('[data-testid="team-content"]');
  }

  /**
   * Handle team-specific error scenarios
   */
  async handleTeamError(errorType: string) {
    switch (errorType) {
      case 'network':
        await this.page.reload();
        break;
      case 'permission':
        await this.basePage.navigateTo('/permission-denied');
        break;
      case 'timeout':
        await this.waitForTeamLoading();
        break;
      default:
        console.log(`Unknown error type: ${errorType}`);
    }
  }

  /**
   * Get team-specific test data
   */
  async getTeamTestData(dataType: string): Promise<any> {
    // This is a placeholder - teams should implement their own test data logic
    const testData = {
      users: {
        admin: { username: 'team-admin', password: 'admin123' },
        user: { username: 'team-user', password: 'user123' }
      },
      settings: {
        theme: 'dark',
        language: 'en',
        timezone: 'UTC'
      }
    };

    return testData[dataType] || {};
  }

  /**
   * Perform team-specific cleanup
   */
  async performTeamCleanup() {
    // Clear team-specific storage
    await this.page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });

    // Clear team-specific cookies
    await this.page.context().clearCookies();
  }

  /**
   * Take team-specific screenshot
   */
  async takeTeamScreenshot(name: string) {
    await this.basePage.takeScreenshot(`team-${name}-${Date.now()}`);
  }

  /**
   * Log team-specific information
   */
  logTeamInfo(message: string, data?: any) {
    console.log(`[Team] ${message}`, data || '');
  }
}
