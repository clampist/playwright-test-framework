// Test configuration management
// This file contains test-related configuration parameters

export const TestConfig = {
  // Browser configuration
  browser: {
    chromium: {
      headless: true,
      slowMo: 0,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    },
    firefox: {
      headless: true,
      slowMo: 0
    },
    webkit: {
      headless: true,
      slowMo: 0
    }
  },

  // Test execution configuration
  execution: {
    timeout: 30000,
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
    defaultTimeout: 5000,
    navigationTimeout: 10000,
    actionTimeout: 5000
  },

  // Retry configuration
  retry: {
    maxRetries: 3,
    retryDelay: 1000,
    exponentialBackoff: true
  },

  // Data configuration
  data: {
    testDataPath: 'tests/data',
    fixturesPath: 'tests/fixtures',
    mockDataPath: 'tests/mocks'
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
      firstContentfulPaint: 2000,
      largestContentfulPaint: 3000,
      cumulativeLayoutShift: 0.1
    }
  },

  // Security configuration
  security: {
    enabled: false,
    checkForVulnerabilities: true,
    allowedDomains: ['localhost', 'example.com']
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

// Test configuration type
export type TestConfigType = typeof TestConfig;
