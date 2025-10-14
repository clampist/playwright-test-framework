import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const baseURL = process.env.BASE_URL || 'http://localhost:3000';

/**
 * Playwright Configuration for MCP Server Integration Example
 * 
 * This configuration is set up to work seamlessly with the MCP Server,
 * generating reports in formats that the MCP Server can read and analyze.
 */
export default defineConfig({
  // Test directory
  testDir: './tests',
  
  // Run tests in parallel
  fullyParallel: true,
  
  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,
  
  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,
  
  // Limit parallel workers in CI
  workers: process.env.CI ? 1 : undefined,
  
  // Reporter configuration - Multiple formats for MCP Server compatibility
  reporter: [
    // HTML report for human viewing
    ['html', { 
      outputFolder: './test-results/html',
      open: 'never' 
    }],
    
    // JSON report for MCP Server resources
    ['json', { 
      outputFile: './test-results/results.json' 
    }],
    
    // JUnit XML for CI integration
    ['junit', { 
      outputFile: './test-results/junit.xml' 
    }],
    
    // Console output
    ['list']
  ],
  
  // Shared settings for all tests
  use: {
    // Base URL for navigation
    baseURL,
    
    // Collect trace on failure for debugging
    trace: 'retain-on-failure',
    
    // Take screenshots on failure
    screenshot: 'only-on-failure',
    
    // Record video on failure
    video: 'retain-on-failure',
    
    // Maximum time for each action
    actionTimeout: 10000,
    
    // Maximum time for navigation
    navigationTimeout: 30000,
  },
  
  // Configure projects for different browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    
    // Uncomment to test in more browsers:
    
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
    
    // Test against mobile viewports:
    
    // {
    //   name: 'mobile-chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    
    // {
    //   name: 'mobile-safari',
    //   use: { ...devices['iPhone 12'] },
    // },
  ],
  
  // Output directory for test artifacts
  outputDir: './test-results/artifacts',
  
  // Web server configuration (optional)
  // Uncomment if you want Playwright to start your dev server
  
  // webServer: {
  //   command: 'npm run dev',
  //   url: baseURL,
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120000,
  // },
});

