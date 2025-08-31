import { test, expect } from '@playwright/test';
import { BasePage } from '@your-org/playwright-test-core';

/**
 * Smoke tests for team project
 * These tests verify that the basic functionality works correctly
 */
test.describe('Smoke Tests', () => {
  
  test('should load the application homepage', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Navigate to homepage
    await basePage.navigateTo('/');
    
    // Verify page loads successfully
    await expect(page).toHaveTitle(/Team Application/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('should display main navigation elements', async ({ page }) => {
    const basePage = new BasePage(page);
    
    await basePage.navigateTo('/');
    
    // Verify main navigation elements are visible
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
  });

  test('should handle basic user interaction', async ({ page }) => {
    const basePage = new BasePage(page);
    
    await basePage.navigateTo('/');
    
    // Test basic click interaction
    const clickableElement = page.locator('button, a').first();
    if (await clickableElement.isVisible()) {
      await clickableElement.click();
      // Verify page responds to interaction
      await expect(page).not.toHaveURL('/');
    }
  });

  test('should load without JavaScript errors', async ({ page }) => {
    // Listen for console errors
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto('/');
    
    // Verify no JavaScript errors occurred
    expect(errors).toHaveLength(0);
  });

  test('should have proper page structure', async ({ page }) => {
    await page.goto('/');
    
    // Verify essential HTML elements
    await expect(page.locator('html')).toBeVisible();
    await expect(page.locator('head')).toBeVisible();
    await expect(page.locator('body')).toBeVisible();
    
    // Verify page has a title
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
  });
});
