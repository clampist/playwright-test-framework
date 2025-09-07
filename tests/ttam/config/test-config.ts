import type { CoreTestConfig } from '../../../core/config';

// TTAM team test configuration
export const TestConfig = {
  // Browser configuration
  browser: {
    chromium: {
      headless: false,
      slowMo: 1000,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    },
    firefox: {
      headless: false,
      slowMo: 1000
    },
    webkit: {
      headless: false,
      slowMo: 1000
    }
  },

  // Test execution configuration
  execution: {
    timeout: 60000,
    retries: 2,
    workers: 1,
    reporter: ['html', 'json', 'junit'],
    parallel: false
  },

  // Screenshot configuration
  screenshot: {
    enabled: true,
    path: 'test-results/screenshots',
    fullPage: true,
    onFailure: true
  },

  // Video recording configuration
  video: {
    enabled: true,
    path: 'test-results/videos',
    onFailure: true,
    size: { width: 1280, height: 720 }
  },

  // Trace configuration
  trace: {
    enabled: true,
    path: 'test-results/traces',
    onFailure: true
  },

  // Wait configuration
  wait: {
    defaultTimeout: 10000,
    navigationTimeout: 30000,
    actionTimeout: 10000
  },

  // Retry configuration
  retry: {
    maxRetries: 3,
    retryDelay: 2000,
    exponentialBackoff: true
  },

  // Data configuration
  data: {
    testDataPath: 'tests/ttam/data',
    fixturesPath: 'tests/ttam/fixtures',
    mockDataPath: 'tests/ttam/mocks'
  },

  // Reporting configuration
  reporting: {
    html: {
      enabled: true,
      path: 'test-results/html-report',
      open: false
    },
    json: {
      enabled: true,
      path: 'test-results/results.json'
    },
    junit: {
      enabled: true,
      path: 'test-results/results.xml'
    }
  },

  // Performance configuration
  performance: {
    enabled: false,
    thresholds: {
      firstContentfulPaint: 3000,
      largestContentfulPaint: 5000,
      cumulativeLayoutShift: 0.1
    }
  },

  // Security configuration
  security: {
    enabled: false,
    checkForVulnerabilities: true,
    allowedDomains: ['ads.tiktok.com', 'ads-staging.tiktok.com', '127.0.0.1', 'localhost']
  }
};

// Get specific configuration
export function getTestConfig() {
  return TestConfig;
}

// Get browser configuration
export function getBrowserConfig(browser: keyof typeof TestConfig.browser) {
  return TestConfig.browser[browser];
}

// Get execution configuration
export function getExecutionConfig() {
  return TestConfig.execution;
}

// Get wait configuration
export function getWaitConfig() {
  return TestConfig.wait;
}

// Get retry configuration
export function getRetryConfig() {
  return TestConfig.retry;
}

// TTAM-specific test configuration type (extends core)
export interface TestConfigType extends CoreTestConfig {
  // TTAM-specific configurations can be added here
}
