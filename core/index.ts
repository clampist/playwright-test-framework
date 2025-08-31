// Core Framework Unified Export
// This file exports all core functionality for teams to use

// Export BasePage and related types
export { BasePage } from './BasePage';
export type { BasePageOptions } from './BasePage';

// Export helper functions
export {
  waitForElement,
  waitForElementToDisappear,
  waitForNetworkIdle,
  smartWait,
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
  FormData, 
  SearchData, 
  NotificationData,
  FileData,
  AddressData,
  BoundaryTestData,
  PerformanceTestData
} from './test-data-factory';

// Export configuration types
export type { EnvironmentConfig } from '../tests/config/environment';
export type { TestConfigType } from '../tests/config/test-config';

// Re-export commonly used Playwright types
export type { Page, Locator, expect, ElementHandle } from '@playwright/test';
