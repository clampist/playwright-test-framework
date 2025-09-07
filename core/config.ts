// Core Framework Configuration Types
// These are generic configuration types that teams can extend

// Core environment configuration interface
export interface CoreEnvironmentConfig {
  baseURL: string;
  apiURL?: string;
  timeout?: number;
  retries?: number;
  headless?: boolean;
  slowMo?: number;
}

// Core test configuration interface
export interface CoreTestConfig {
  browser?: {
    headless?: boolean;
    slowMo?: number;
    args?: string[];
  };
  execution?: {
    timeout?: number;
    retries?: number;
    workers?: number;
    reporter?: string[];
    parallel?: boolean;
  };
  screenshot?: {
    enabled?: boolean;
    path?: string;
    fullPage?: boolean;
    onFailure?: boolean;
  };
  video?: {
    enabled?: boolean;
    path?: string;
    onFailure?: boolean;
    size?: { width: number; height: number };
  };
  trace?: {
    enabled?: boolean;
    path?: string;
    onFailure?: boolean;
  };
  wait?: {
    defaultTimeout?: number;
    navigationTimeout?: number;
    actionTimeout?: number;
  };
  retry?: {
    maxRetries?: number;
    retryDelay?: number;
    exponentialBackoff?: boolean;
  };
  data?: {
    testDataPath?: string;
    fixturesPath?: string;
    mockDataPath?: string;
  };
  reporting?: {
    html?: {
      enabled?: boolean;
      path?: string;
      open?: boolean;
    };
    json?: {
      enabled?: boolean;
      path?: string;
    };
    junit?: {
      enabled?: boolean;
      path?: string;
    };
  };
  performance?: {
    enabled?: boolean;
    thresholds?: {
      firstContentfulPaint?: number;
      largestContentfulPaint?: number;
      cumulativeLayoutShift?: number;
    };
  };
  security?: {
    enabled?: boolean;
    checkForVulnerabilities?: boolean;
    allowedDomains?: string[];
  };
}

// Default core environment configuration
export const defaultCoreEnvironmentConfig: CoreEnvironmentConfig = {
  baseURL: 'http://localhost:3000',
  timeout: 10000,
  retries: 2,
  headless: false,
  slowMo: 1000
};

// Default core test configuration
export const defaultCoreTestConfig: CoreTestConfig = {
  browser: {
    headless: false,
    slowMo: 1000,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  },
  execution: {
    timeout: 60000,
    retries: 2,
    workers: 1,
    reporter: ['html', 'json'],
    parallel: false
  },
  screenshot: {
    enabled: true,
    path: 'test-results/screenshots',
    fullPage: true,
    onFailure: true
  },
  video: {
    enabled: true,
    path: 'test-results/videos',
    onFailure: true,
    size: { width: 1280, height: 720 }
  },
  trace: {
    enabled: true,
    path: 'test-results/traces',
    onFailure: true
  },
  wait: {
    defaultTimeout: 10000,
    navigationTimeout: 30000,
    actionTimeout: 10000
  },
  retry: {
    maxRetries: 3,
    retryDelay: 2000,
    exponentialBackoff: true
  }
};
