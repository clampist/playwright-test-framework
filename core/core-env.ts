import { config } from 'dotenv';
import type { CoreEnvironmentConfig } from './config';

// Load environment variables from .env file
config();

/**
 * Base Environment Configuration Manager
 * Provides abstract base class for environment configuration management
 */
export abstract class BaseEnvironmentManager {
  protected config: CoreEnvironmentConfig;

  constructor() {
    this.config = this.loadEnvironmentConfig();
  }

  /**
   * Load environment configuration - to be implemented by subclasses
   */
  protected abstract loadEnvironmentConfig(): CoreEnvironmentConfig;

  /**
   * Get current environment configuration
   */
  public getConfig(): CoreEnvironmentConfig {
    return { ...this.config };
  }
}

/**
 * Core Environment Configuration Manager
 * Reads configuration from .env file and provides environment-specific settings
 */
export class CoreEnvironmentManager extends BaseEnvironmentManager {
  private static instance: CoreEnvironmentManager;

  private constructor() {
    super();
  }

  public static getInstance(): CoreEnvironmentManager {
    if (!CoreEnvironmentManager.instance) {
      CoreEnvironmentManager.instance = new CoreEnvironmentManager();
    }
    return CoreEnvironmentManager.instance;
  }

  /**
   * Load environment configuration from .env file
   */
  protected loadEnvironmentConfig(): CoreEnvironmentConfig {
    const nodeEnv = process.env.NODE_ENV || 'development';
    
    return {
      baseURL: process.env.BASE_URL || 'http://localhost:3000',
      apiURL: process.env.API_URL || `${process.env.BASE_URL || 'http://localhost:3000'}/api`,
      timeout: parseInt(process.env.API_TIMEOUT || '10000', 10),
      retries: parseInt(process.env.TEST_RETRIES || '2', 10),
      headless: process.env.HEADLESS === 'true' || nodeEnv === 'production',
      slowMo: parseInt(process.env.SLOW_MO || '0', 10)
    };
  }

  /**
   * Get current environment configuration
   */
  public getConfig(): CoreEnvironmentConfig {
    return { ...this.config };
  }

  /**
   * Get base URL
   */
  public getBaseURL(): string {
    return this.config.baseURL;
  }

  /**
   * Get API URL
   */
  public getApiURL(): string {
    return this.config.apiURL || `${this.config.baseURL}/api`;
  }

  /**
   * Get timeout setting
   */
  public getTimeout(): number {
    return this.config.timeout || 10000;
  }

  /**
   * Get retry count
   */
  public getRetries(): number {
    return this.config.retries || 0;
  }

  /**
   * Check if headless mode is enabled
   */
  public isHeadless(): boolean {
    return this.config.headless || false;
  }

  /**
   * Get slow motion delay
   */
  public getSlowMo(): number {
    return this.config.slowMo || 0;
  }

  /**
   * Get current environment name
   */
  public getEnvironment(): string {
    return process.env.NODE_ENV || 'development';
  }

  /**
   * Check if running in CI environment
   */
  public isCI(): boolean {
    return process.env.CI === 'true';
  }


  /**
   * Reload configuration (useful for testing)
   */
  public reload(): void {
    this.config = this.loadEnvironmentConfig();
  }
}

// Export singleton instance
export const coreEnvironmentManager = CoreEnvironmentManager.getInstance();

// Export convenience functions
export const getBaseURL = () => coreEnvironmentManager.getBaseURL();
export const getApiURL = () => coreEnvironmentManager.getApiURL();
export const getTimeout = () => coreEnvironmentManager.getTimeout();
export const getRetries = () => coreEnvironmentManager.getRetries();
export const isHeadless = () => coreEnvironmentManager.isHeadless();
export const getSlowMo = () => coreEnvironmentManager.getSlowMo();
export const getEnvironment = () => coreEnvironmentManager.getEnvironment();
export const isCI = () => coreEnvironmentManager.isCI();
