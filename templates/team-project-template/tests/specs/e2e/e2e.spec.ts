import { test, expect } from '@playwright/test';
import { BasePage } from '@your-org/playwright-test-core';

/**
 * End-to-end tests for team project
 * These tests verify complete user workflows
 */
test.describe('End-to-End Tests', () => {
  
  test('should complete full user registration flow', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Start at homepage
    await basePage.navigateTo('/');
    
    // Navigate to registration page
    await page.locator('[data-testid="register-link"]').click();
    await expect(page).toHaveURL(/register/);
    
    // Fill registration form
    await page.locator('[data-testid="username-input"]').fill('testuser');
    await page.locator('[data-testid="email-input"]').fill('test@example.com');
    await page.locator('[data-testid="password-input"]').fill('password123');
    await page.locator('[data-testid="confirm-password-input"]').fill('password123');
    
    // Submit registration
    await page.locator('[data-testid="register-button"]').click();
    
    // Verify successful registration
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('[data-testid="welcome-message"]')).toContainText('Welcome');
  });

  test('should complete full user login and logout flow', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Navigate to login page
    await basePage.navigateTo('/login');
    
    // Login
    await page.locator('[data-testid="username-input"]').fill('testuser');
    await page.locator('[data-testid="password-input"]').fill('password123');
    await page.locator('[data-testid="login-button"]').click();
    
    // Verify successful login
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();
    
    // Logout
    await page.locator('[data-testid="user-menu"]').click();
    await page.locator('[data-testid="logout-button"]').click();
    
    // Verify successful logout
    await expect(page).toHaveURL(/login/);
    await expect(page.locator('[data-testid="login-form"]')).toBeVisible();
  });

  test('should complete full data creation and management flow', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Login first
    await basePage.navigateTo('/login');
    await page.locator('[data-testid="username-input"]').fill('testuser');
    await page.locator('[data-testid="password-input"]').fill('password123');
    await page.locator('[data-testid="login-button"]').click();
    
    // Navigate to data management page
    await page.locator('[data-testid="data-management-link"]').click();
    await expect(page).toHaveURL(/data-management/);
    
    // Create new data
    await page.locator('[data-testid="create-data-button"]').click();
    await page.locator('[data-testid="data-name-input"]').fill('Test Data');
    await page.locator('[data-testid="data-description-input"]').fill('Test Description');
    await page.locator('[data-testid="save-data-button"]').click();
    
    // Verify data was created
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    await expect(page.locator('text=Test Data')).toBeVisible();
    
    // Edit data
    await page.locator('[data-testid="edit-data-button"]').first().click();
    await page.locator('[data-testid="data-name-input"]').fill('Updated Test Data');
    await page.locator('[data-testid="save-data-button"]').click();
    
    // Verify data was updated
    await expect(page.locator('text=Updated Test Data')).toBeVisible();
    
    // Delete data
    await page.locator('[data-testid="delete-data-button"]').first().click();
    await page.locator('[data-testid="confirm-delete-button"]').click();
    
    // Verify data was deleted
    await expect(page.locator('text=Updated Test Data')).not.toBeVisible();
  });

  test('should handle complete error recovery flow', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Navigate to a page that might have errors
    await basePage.navigateTo('/error-prone-page');
    
    // Trigger an error
    await page.locator('[data-testid="trigger-error-button"]').click();
    
    // Verify error is displayed
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible();
    
    // Attempt error recovery
    await page.locator('[data-testid="retry-button"]').click();
    
    // Verify recovery was successful
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    await expect(page.locator('[data-testid="error-message"]')).not.toBeVisible();
  });

  test('should complete full settings configuration flow', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Login first
    await basePage.navigateTo('/login');
    await page.locator('[data-testid="username-input"]').fill('testuser');
    await page.locator('[data-testid="password-input"]').fill('password123');
    await page.locator('[data-testid="login-button"]').click();
    
    // Navigate to settings
    await page.locator('[data-testid="settings-link"]').click();
    await expect(page).toHaveURL(/settings/);
    
    // Configure various settings
    await page.locator('[data-testid="theme-selector"]').selectOption('dark');
    await page.locator('[data-testid="language-selector"]').selectOption('en');
    await page.locator('[data-testid="notifications-toggle"]').check();
    
    // Save settings
    await page.locator('[data-testid="save-settings-button"]').click();
    
    // Verify settings were saved
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    
    // Verify settings are applied
    await expect(page.locator('[data-testid="theme-selector"]')).toHaveValue('dark');
    await expect(page.locator('[data-testid="language-selector"]')).toHaveValue('en');
    await expect(page.locator('[data-testid="notifications-toggle"]')).toBeChecked();
  });
});
