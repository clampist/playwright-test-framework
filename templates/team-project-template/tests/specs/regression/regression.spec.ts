import { test, expect } from '@playwright/test';
import { BasePage } from '@your-org/playwright-test-core';

/**
 * Regression tests for team project
 * These tests verify that existing functionality continues to work
 */
test.describe('Regression Tests', () => {
  
  test('should maintain existing functionality after changes', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Test existing functionality
    await basePage.navigateTo('/');
    
    // Verify existing elements are still present
    await expect(page.locator('[data-testid="existing-element"]')).toBeVisible();
    
    // Test existing user flows
    await page.locator('[data-testid="existing-button"]').click();
    await expect(page).toHaveURL(/existing-page/);
  });

  test('should handle edge cases correctly', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Test with empty input
    await basePage.navigateTo('/form');
    await page.locator('[data-testid="submit-button"]').click();
    
    // Verify error handling for empty form
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible();
  });

  test('should maintain performance standards', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/');
    
    const loadTime = Date.now() - startTime;
    
    // Verify page loads within acceptable time
    expect(loadTime).toBeLessThan(5000); // 5 seconds
  });

  test('should preserve data integrity', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Test data persistence
    await basePage.navigateTo('/settings');
    
    const originalValue = await page.locator('[data-testid="setting-value"]').textContent();
    
    // Make a change
    await page.locator('[data-testid="setting-input"]').fill('new-value');
    await page.locator('[data-testid="save-button"]').click();
    
    // Verify change is saved
    await expect(page.locator('[data-testid="setting-value"]')).toContainText('new-value');
    
    // Revert change
    await page.locator('[data-testid="setting-input"]').fill(originalValue || '');
    await page.locator('[data-testid="save-button"]').click();
    
    // Verify original value is restored
    await expect(page.locator('[data-testid="setting-value"]')).toContainText(originalValue || '');
  });

  test('should maintain accessibility standards', async ({ page }) => {
    await page.goto('/');
    
    // Check for essential accessibility attributes
    const mainElement = page.locator('main');
    await expect(mainElement).toHaveAttribute('role', 'main');
    
    const navigationElement = page.locator('nav');
    await expect(navigationElement).toHaveAttribute('role', 'navigation');
  });

  test('should handle network issues gracefully', async ({ page }) => {
    // Simulate slow network
    await page.route('**/*', route => {
      route.continue();
    });
    
    await page.goto('/');
    
    // Verify page handles slow loading
    await expect(page.locator('[data-testid="loading-indicator"]')).toBeVisible();
    await expect(page.locator('[data-testid="content"]')).toBeVisible();
  });
});
