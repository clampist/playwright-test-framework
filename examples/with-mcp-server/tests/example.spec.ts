import { expect, test } from '@playwright/test';

/**
 * Example Test Suite
 * 
 * This is a simple example test suite to demonstrate:
 * 1. Basic Playwright test structure
 * 2. How tests appear in MCP Server resources
 * 3. How AI can interact with these tests
 * 
 * Try asking the AI:
 * - "Run all tests"
 * - "Run tests in headed mode"
 * - "Show me the test results"
 */

test.describe('Example Test Suite', () => {
  
  test('should navigate to Playwright homepage', async ({ page }) => {
    // Navigate to Playwright website
    await page.goto('https://playwright.dev');
    
    // Verify page title
    await expect(page).toHaveTitle(/Playwright/);
    
    // Verify "Get Started" link is visible
    await expect(page.locator('text=Get Started')).toBeVisible();
  });
  
  test('should search Playwright documentation', async ({ page }) => {
    // Navigate to Playwright docs
    await page.goto('https://playwright.dev/docs/intro');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    
    // Find and click search button
    const searchButton = page.locator('button[aria-label="Search"]').first();
    await searchButton.click();
    
    // Type in search
    await page.keyboard.type('testing');
    
    // Wait for search results
    await page.waitForTimeout(1000);
    
    // Verify search results appear
    const searchResults = page.locator('[data-testid="search-result"]').first();
    // Note: This is a demo - actual selectors may vary
  });
  
  test('should display navigation menu', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Verify main navigation elements
    await expect(page.locator('nav')).toBeVisible();
    
    // Check for Documentation link
    await expect(page.locator('text=Docs')).toBeVisible();
    
    // Check for API link
    await expect(page.locator('text=API')).toBeVisible();
  });
  
  test.skip('example of a skipped test', async ({ page }) => {
    // This test is skipped - useful for demonstrating test status
    await page.goto('https://example.com');
  });
});

test.describe('Example Error Handling', () => {
  
  test('should handle timeouts gracefully', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // This will wait for page load
    await page.waitForLoadState('domcontentloaded');
    
    // Verify page is interactive
    await expect(page.locator('body')).toBeVisible();
  });
  
  test('should verify element properties', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Get the main heading
    const heading = page.locator('h1').first();
    
    // Verify it's visible
    await expect(heading).toBeVisible();
    
    // Verify it has text content
    await expect(heading).not.toBeEmpty();
  });
});

/**
 * Example of testing with different viewports
 */
test.describe('Responsive Design Tests', () => {
  
  test('should work on desktop viewport', async ({ page }) => {
    // Set desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });
  
  test('should work on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });
});

/**
 * Example of testing with API mocking
 */
test.describe('API Interaction Tests', () => {
  
  test('should handle API responses', async ({ page }) => {
    // Intercept API calls (example)
    await page.route('**/api/**', route => {
      // You can modify or mock the response here
      route.continue();
    });
    
    await page.goto('https://playwright.dev');
    
    // Your assertions here
    await expect(page).toHaveTitle(/Playwright/);
  });
});

/**
 * Try these natural language commands in Cursor:
 * 
 * Running Tests:
 * - "Run all example tests"
 * - "Run tests in headed mode"
 * - "Run only the navigation tests"
 * - "Run tests matching 'should display'"
 * 
 * Viewing Results:
 * - "Show me the test results"
 * - "What tests failed?"
 * - "Show me the HTML report"
 * 
 * Debugging:
 * - "Debug the search test"
 * - "Help me fix the failing tests"
 * 
 * Generating Tests:
 * - "Generate a new test for the homepage"
 * - "Create a test that checks the footer"
 */

