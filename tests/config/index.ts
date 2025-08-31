// Configuration module unified export
// Provides unified access entry for all configurations

export * from './environment';
export * from './test-config';

// Configuration Manager - Provides unified configuration access interface
export class ConfigManager {
  private static instance: ConfigManager;
  private environment: any;
  private testConfig: any;

  private constructor() {
    // Private constructor to ensure singleton pattern
  }

  public static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  // Initialize configuration
  public initialize() {
    const { getCurrentEnvironment } = require('./environment');
    const { getTestConfig } = require('./test-config');
    
    this.environment = getCurrentEnvironment();
    this.testConfig = getTestConfig();
  }

  // Get environment configuration
  public getEnvironment() {
    return this.environment;
  }

  // Get test configuration
  public getTestConfig() {
    return this.testConfig;
  }

  // Get base URL
  public getBaseURL(): string {
    return this.environment?.baseURL || 'http://localhost:3000';
  }

  // Get API URL
  public getApiURL(): string {
    return this.environment?.apiURL || 'http://localhost:3001';
  }

  // Get timeout configuration
  public getTimeout(): number {
    return this.environment?.timeout || this.testConfig?.execution?.timeout || 30000;
  }

  // Get retry count
  public getRetries(): number {
    return this.environment?.retries || this.testConfig?.execution?.retries || 2;
  }

  // Get wait timeout
  public getWaitTimeout(): number {
    return this.testConfig?.wait?.defaultTimeout || 5000;
  }

  // Get screenshot configuration
  public getScreenshotConfig() {
    return this.testConfig?.screenshot;
  }

  // Get video configuration
  public getVideoConfig() {
    return this.testConfig?.video;
  }

  // Get trace configuration
  public getTraceConfig() {
    return this.testConfig?.trace;
  }

  // Get reporting configuration
  public getReportingConfig() {
    return this.testConfig?.reporting;
  }

  // Get performance configuration
  public getPerformanceConfig() {
    return this.testConfig?.performance;
  }

  // Get security configuration
  public getSecurityConfig() {
    return this.testConfig?.security;
  }

  // Get browser configuration
  public getBrowserConfig(browser: string) {
    return this.testConfig?.browser?.[browser];
  }

  // Check if it's development environment
  public isDevelopment(): boolean {
    return process.env.NODE_ENV === 'development';
  }

  // Check if it's production environment
  public isProduction(): boolean {
    return process.env.NODE_ENV === 'production';
  }

  // Check if it's staging environment
  public isStaging(): boolean {
    return process.env.NODE_ENV === 'staging';
  }

  // Get current environment name
  public getCurrentEnvironmentName(): string {
    return process.env.NODE_ENV || 'development';
  }
}

// Export configuration manager instance
export const configManager = ConfigManager.getInstance();
