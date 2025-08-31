import { test, expect } from '@playwright/test';
import { configManager } from '../config';

/**
 * Configuration Usage Examples
 * Demonstrates how to use the configuration manager
 */
test.describe('Configuration Examples', () => {
  
  test('Get environment information using configuration manager', async ({ page }) => {
    // Get base URL
    const baseURL = configManager.getBaseURL();
    console.log('Base URL:', baseURL);
    
    // Get API URL
    const apiURL = configManager.getApiURL();
    console.log('API URL:', apiURL);
    
    // Get timeout configuration
    const timeout = configManager.getTimeout();
    console.log('Timeout:', timeout);
    
    // Get retry count
    const retries = configManager.getRetries();
    console.log('Retries:', retries);
    
    // Check current environment
    console.log('Is Development:', configManager.isDevelopment());
    console.log('Is Production:', configManager.isProduction());
    console.log('Is Staging:', configManager.isStaging());
    console.log('Current Environment:', configManager.getCurrentEnvironmentName());
  });

  test('Get test configuration using configuration manager', async ({ page }) => {
    // Get screenshot configuration
    const screenshotConfig = configManager.getScreenshotConfig();
    console.log('Screenshot Config:', screenshotConfig);
    
    // Get video configuration
    const videoConfig = configManager.getVideoConfig();
    console.log('Video Config:', videoConfig);
    
    // Get trace configuration
    const traceConfig = configManager.getTraceConfig();
    console.log('Trace Config:', traceConfig);
    
    // Get reporting configuration
    const reportingConfig = configManager.getReportingConfig();
    console.log('Reporting Config:', reportingConfig);
    
    // Get performance configuration
    const performanceConfig = configManager.getPerformanceConfig();
    console.log('Performance Config:', performanceConfig);
    
    // Get security configuration
    const securityConfig = configManager.getSecurityConfig();
    console.log('Security Config:', securityConfig);
  });

  test('Get browser configuration using configuration manager', async ({ page }) => {
    // Get Chrome configuration
    const chromeConfig = configManager.getBrowserConfig('chromium');
    console.log('Chrome Config:', chromeConfig);
    
    // Get Firefox configuration
    const firefoxConfig = configManager.getBrowserConfig('firefox');
    console.log('Firefox Config:', firefoxConfig);
    
    // Get Safari configuration
    const webkitConfig = configManager.getBrowserConfig('webkit');
    console.log('Webkit Config:', webkitConfig);
  });

  test('Use different configurations based on environment', async ({ page }) => {
    // Set different wait times based on environment
    const waitTimeout = configManager.getWaitTimeout();
    
    // Navigate to page
    await page.goto(configManager.getBaseURL());
    
    // Wait for element using configured timeout
    await page.waitForSelector('[data-testid="main-content"]', { timeout: waitTimeout });
    
    // Verify page title
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('Use configuration for conditional testing', async ({ page }) => {
    // Only execute certain tests in development environment
    if (configManager.isDevelopment()) {
      console.log('Running development-specific test');
      
      // Development environment specific test logic
      await page.goto(configManager.getBaseURL());
      await page.waitForSelector('[data-testid="dev-tools"]');
    }
    
    // Only execute certain tests in production environment
    if (configManager.isProduction()) {
      console.log('Running production-specific test');
      
      // Production environment specific test logic
      await page.goto(configManager.getBaseURL());
      await expect(page.locator('[data-testid="analytics"]')).toBeVisible();
    }
  });

  test('Use configuration for performance testing', async ({ page }) => {
    const performanceConfig = configManager.getPerformanceConfig();
    
    if (performanceConfig.enabled) {
      console.log('Running performance test with thresholds:', performanceConfig.thresholds);
      
      // Performance test logic
      await page.goto(configManager.getBaseURL());
      
      // Measure page load performance
      const metrics = await page.evaluate(() => {
        return {
          firstContentfulPaint: performance.getEntriesByType('paint')[0]?.startTime,
          largestContentfulPaint: performance.getEntriesByType('largest-contentful-paint')[0]?.startTime
        };
      });
      
      // Verify performance metrics
      expect(metrics.firstContentfulPaint).toBeLessThan(performanceConfig.thresholds.firstContentfulPaint);
      expect(metrics.largestContentfulPaint).toBeLessThan(performanceConfig.thresholds.largestContentfulPaint);
    }
  });

  test('Use configuration for security testing', async ({ page }) => {
    const securityConfig = configManager.getSecurityConfig();
    
    if (securityConfig.enabled) {
      console.log('Running security test with allowed domains:', securityConfig.allowedDomains);
      
      // Security test logic
      await page.goto(configManager.getBaseURL());
      
      // Check if only allowed domains are loaded
      const requests = page.request.all();
      for (const request of requests) {
        const url = new URL(request.url());
        expect(securityConfig.allowedDomains).toContain(url.hostname);
      }
    }
  });
});
