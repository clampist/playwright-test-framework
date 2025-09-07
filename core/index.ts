// Core Framework Unified Export
// This file exports all core functionality for teams to use

// Export BasePage
export { BasePage } from './BasePage';

// Export helper functions
export {
  waitForElement,
  waitForElementToDisappear,
  waitForNetworkIdle,
  retryOperation,
  waitForCondition,
  formatDateTime,
  generateUniqueId,
  isValidEmail,
  isValidUrl,
  deepEqual,
  mergeObjects,
  debounce,
  throttle
} from './helpers';

// Export test data factory
export { TestDataFactory } from './test-data-factory';
export type { 
  UserData, 
  LoginFormData,
  RegistrationFormData,
  PasswordChangeFormData,
  SearchQuery,
  SearchResult,
  NotificationData,
  FileData,
  AddressData,
  BoundaryTestData,
  PerformanceTestData
} from './test-data-factory';

// Export core configuration types
export type { CoreEnvironmentConfig } from './config';
export type { CoreTestConfig } from './config';

// Export environment manager
export { 
  BaseEnvironmentManager,
  CoreEnvironmentManager, 
  coreEnvironmentManager,
  getBaseURL,
  getApiURL,
  getTimeout,
  getRetries,
  isHeadless,
  getSlowMo,
  getEnvironment,
  isCI
} from './core-env';

// Re-export commonly used Playwright types
export type { Page, Locator, expect, ElementHandle } from '@playwright/test';
