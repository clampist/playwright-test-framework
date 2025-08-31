import { expect, Locator, Page } from '@playwright/test';

/**
 * Custom assertions for team-specific testing needs
 * Extends Playwright's expect with team-specific assertions
 */
export class CustomAssertions {
  constructor(private page: Page) {}

  /**
   * Assert that team-specific element is visible and contains expected text
   */
  async expectTeamElementVisible(selector: string, expectedText?: string) {
    const element = this.page.locator(selector);
    await expect(element).toBeVisible();
    
    if (expectedText) {
      await expect(element).toContainText(expectedText);
    }
  }

  /**
   * Assert that team-specific feature flag is enabled
   */
  async expectTeamFeatureEnabled(featureName: string) {
    const featureElement = this.page.locator(`[data-feature="${featureName}"]`);
    await expect(featureElement).toBeVisible();
  }

  /**
   * Assert that team-specific user has correct permissions
   */
  async expectTeamUserPermissions(expectedPermissions: string[]) {
    const userContext = await this.page.evaluate(() => {
      // This is a placeholder - teams should implement their own permission check logic
      return {
        permissions: ['read', 'write']
      };
    });

    for (const permission of expectedPermissions) {
      expect(userContext.permissions).toContain(permission);
    }
  }

  /**
   * Assert that team-specific API response is successful
   */
  async expectTeamApiResponse(url: string, expectedStatus: number = 200) {
    const response = await this.page.waitForResponse(url);
    expect(response.status()).toBe(expectedStatus);
  }

  /**
   * Assert that team-specific form validation works correctly
   */
  async expectTeamFormValidation(formSelector: string, fieldName: string, expectedError: string) {
    const form = this.page.locator(formSelector);
    const field = form.locator(`[name="${fieldName}"]`);
    const errorElement = form.locator(`[data-error="${fieldName}"]`);
    
    // Trigger validation by leaving field empty and submitting
    await field.clear();
    await form.locator('button[type="submit"]').click();
    
    await expect(errorElement).toBeVisible();
    await expect(errorElement).toContainText(expectedError);
  }

  /**
   * Assert that team-specific navigation works correctly
   */
  async expectTeamNavigation(linkText: string, expectedUrl: string) {
    const link = this.page.locator(`a:has-text("${linkText}")`);
    await link.click();
    await expect(this.page).toHaveURL(expectedUrl);
  }

  /**
   * Assert that team-specific data is loaded correctly
   */
  async expectTeamDataLoaded(dataSelector: string, expectedData: any) {
    const dataElement = this.page.locator(dataSelector);
    await expect(dataElement).toBeVisible();
    
    const actualData = await dataElement.textContent();
    expect(actualData).toContain(expectedData);
  }

  /**
   * Assert that team-specific error handling works correctly
   */
  async expectTeamErrorHandling(errorType: string, expectedErrorMessage: string) {
    const errorElement = this.page.locator('[data-testid="error-message"]');
    await expect(errorElement).toBeVisible();
    await expect(errorElement).toContainText(expectedErrorMessage);
  }

  /**
   * Assert that team-specific performance meets requirements
   */
  async expectTeamPerformance(metric: string, maxValue: number) {
    const performanceMetrics = await this.page.evaluate(() => {
      return {
        loadTime: performance.timing.loadEventEnd - performance.timing.navigationStart,
        domContentLoaded: performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart
      };
    });

    const actualValue = performanceMetrics[metric];
    expect(actualValue).toBeLessThan(maxValue);
  }

  /**
   * Assert that team-specific accessibility requirements are met
   */
  async expectTeamAccessibility(selector: string) {
    const element = this.page.locator(selector);
    
    // Check for ARIA attributes
    const ariaLabel = await element.getAttribute('aria-label');
    expect(ariaLabel).toBeTruthy();
    
    // Check for proper heading structure
    const headingLevel = await element.getAttribute('role');
    if (headingLevel === 'heading') {
      const level = await element.getAttribute('aria-level');
      expect(level).toBeTruthy();
    }
  }

  /**
   * Assert that team-specific responsive design works correctly
   */
  async expectTeamResponsiveDesign(viewport: { width: number; height: number }) {
    await this.page.setViewportSize(viewport);
    
    // Check if responsive elements are visible
    const responsiveElement = this.page.locator('[data-responsive="true"]');
    await expect(responsiveElement).toBeVisible();
  }

  /**
   * Assert that team-specific internationalization works correctly
   */
  async expectTeamI18n(language: string, expectedText: string) {
    // Set language
    await this.page.evaluate((lang) => {
      document.documentElement.lang = lang;
    }, language);
    
    // Check for translated text
    const translatedElement = this.page.locator(`[data-i18n="${language}"]`);
    await expect(translatedElement).toContainText(expectedText);
  }
}
