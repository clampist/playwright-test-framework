import { config } from 'dotenv';
import { BaseEnvironmentManager, coreEnvironmentManager } from '../../../core';
import type { CoreEnvironmentConfig } from '../../../core/config';
import { getCampaignCreationPath } from '../data/paths';

// Load TTAM-specific environment variables
config({ path: './tests/ttam/.env.ttam' });

/**
 * TTAM Environment Configuration Interface
 * Extends core configuration with TTAM-specific settings
 */
export interface TTAMEnvironmentConfig extends CoreEnvironmentConfig {
  aadvid: string;
  tiktokApiUrl: string;
  campaignCreationPath: string;
}

/**
 * TTAM-specific environment configuration type (extends core)
 */
export interface EnvironmentConfig extends CoreEnvironmentConfig {
  apiURL: string;
}

/**
 * TTAM Environment Configuration Manager
 * Extends core environment manager with TTAM-specific configuration
 */
export class TTAMEnvironmentManager extends BaseEnvironmentManager {
  private static instance: TTAMEnvironmentManager;
  private ttamConfig: TTAMEnvironmentConfig;

  private constructor() {
    super();
    this.ttamConfig = this.loadTTAMConfig();
  }

  public static getInstance(): TTAMEnvironmentManager {
    if (!TTAMEnvironmentManager.instance) {
      TTAMEnvironmentManager.instance = new TTAMEnvironmentManager();
    }
    return TTAMEnvironmentManager.instance;
  }

  /**
   * Load core environment configuration
   */
  protected loadEnvironmentConfig(): CoreEnvironmentConfig {
    return coreEnvironmentManager.getConfig();
  }

  /**
   * Get all TTAM-specific environment variables
   */
  private getTTAMEnvVars() {
    return {
      // URLs
      ttamBaseUrl: process.env.TTAM_BASE_URL,
      ttamStagingUrl: process.env.TTAM_STAGING_URL,
      ttamApiUrl: process.env.TTAM_API_URL,
      ttamStagingApiUrl: process.env.TTAM_STAGING_API_URL,
      
      // Settings
      ttamTimeout: process.env.TTAM_TIMEOUT,
      ttamRetries: process.env.TTAM_RETRIES,
      ttamHeadless: process.env.TTAM_HEADLESS,
      ttamSlowMo: process.env.TTAM_SLOW_MO,
      
      // Debug settings
      ttamDebug: process.env.TTAM_DEBUG,
      ttamVerboseLogging: process.env.TTAM_VERBOSE_LOGGING,
      ttamScreenshot: process.env.TTAM_SCREENSHOT,
      ttamVideo: process.env.TTAM_VIDEO,
      
      // Account
      aadvid: process.env.AADVID
    };
  }

  /**
   * Get TTAM base URL based on environment
   */
  private getTTAMBaseURLPrivate(env: string): string {
    const envVars = this.getTTAMEnvVars();
    const stagingUrl = envVars.ttamStagingUrl || 'https://ads-staging.tiktok.com';
    const productionUrl = envVars.ttamBaseUrl || 'https://ads.tiktok.com';
    
    switch (env) {
      case 'staging':
        return stagingUrl;
      case 'production':
        return productionUrl;
      default:
        return productionUrl;
    }
  }

  /**
   * Load TTAM-specific configuration
   */
  private loadTTAMConfig(): TTAMEnvironmentConfig {
    const coreConfig = this.loadEnvironmentConfig();
    const nodeEnv = coreEnvironmentManager.getEnvironment();
    
    // Get TTAM-specific URLs based on environment
    const baseURL = this.getTTAMBaseURLPrivate(nodeEnv);
    
    return {
      ...coreConfig,
      baseURL,
      aadvid: this.getTTAMEnvVars().aadvid || '',
      tiktokApiUrl: `${baseURL}/api`,
      campaignCreationPath: getCampaignCreationPath()
    };
  }


  /**
   * Get TTAM-specific configuration
   */
  public getTTAMConfig(): TTAMEnvironmentConfig {
    return { ...this.ttamConfig };
  }

  /**
   * Get TikTok Ads account ID (internal)
   */
  private getAadvidInternal(): string {
    return this.ttamConfig.aadvid;
  }

  /**
   * Get TikTok Ads API URL
   */
  public getTikTokApiUrl(): string {
    return this.ttamConfig.tiktokApiUrl;
  }

  /**
   * Get campaign creation path
   */
  public getCampaignCreationPath(): string {
    return this.ttamConfig.campaignCreationPath;
  }

  /**
   * Get complete campaign creation URL
   */
  public getCampaignCreationUrl(aadvid?: string): string {
    const actualAadvid = aadvid || this.getAadvidInternal();
    return `${this.ttamConfig.baseURL}${this.ttamConfig.campaignCreationPath}?aadvid=${actualAadvid}`;
  }

  /**
   * Get TTAM environment variables (public access)
   */
  public getTTAMEnvVarsPublic() {
    return this.getTTAMEnvVars();
  }

  /**
   * Get TTAM base URL for specific environment (public access)
   */
  public getTTAMBaseURLPublic(env: string): string {
    return this.getTTAMBaseURLPrivate(env);
  }

  /**
   * Get AADVID (public access)
   */
  public getAadvidPublic(): string {
    return this.getTTAMEnvVars().aadvid || '';
  }

  /**
   * Check if debug mode is enabled
   */
  public isDebugEnabled(): boolean {
    return this.getTTAMEnvVars().ttamDebug === 'true';
  }

  /**
   * Check if verbose logging is enabled
   */
  public isVerboseLoggingEnabled(): boolean {
    return this.getTTAMEnvVars().ttamVerboseLogging === 'true';
  }

  /**
   * Check if screenshot is enabled
   */
  public isScreenshotEnabled(): boolean {
    return this.getTTAMEnvVars().ttamScreenshot === 'true';
  }

  /**
   * Check if video is enabled
   */
  public isVideoEnabled(): boolean {
    return this.getTTAMEnvVars().ttamVideo === 'true';
  }

  /**
   * Get environment configuration for specific environment
   */
  public getEnvironmentConfig(env: string): EnvironmentConfig {
    const envVars = this.getTTAMEnvVars();
    const baseURL = this.getTTAMBaseURLPrivate(env);
    
    return {
      baseURL,
      apiURL: `${baseURL}/api`,
      timeout: parseInt(envVars.ttamTimeout || '10000', 10),
      retries: parseInt(envVars.ttamRetries || '2', 10),
      headless: envVars.ttamHeadless === 'true' || false,
      slowMo: parseInt(envVars.ttamSlowMo || '1000', 10)
    };
  }

  /**
   * Get current environment configuration
   */
  public getCurrentEnvironmentConfig(): EnvironmentConfig {
    const env = coreEnvironmentManager.getEnvironment();
    return this.getEnvironmentConfig(env);
  }

  /**
   * Reload configuration (useful for testing)
   */
  public reload(): void {
    this.config = this.loadEnvironmentConfig();
    this.ttamConfig = this.loadTTAMConfig();
  }
}

// Export singleton instance
export const ttamEnvironmentManager = TTAMEnvironmentManager.getInstance();

// Export convenience functions
export const getTTAMConfig = () => ttamEnvironmentManager.getTTAMConfig();
export const getTikTokApiUrl = () => ttamEnvironmentManager.getTikTokApiUrl();
export const getCampaignCreationUrl = (aadvid?: string) => ttamEnvironmentManager.getCampaignCreationUrl(aadvid);

// Export TTAM environment variable access functions
export const getTTAMEnvVars = () => ttamEnvironmentManager.getTTAMEnvVarsPublic();
export const getTTAMBaseURL = (env: string) => ttamEnvironmentManager.getTTAMBaseURLPublic(env);
export const getAadvid = () => ttamEnvironmentManager.getAadvidPublic();
export const isTTAMDebugEnabled = () => ttamEnvironmentManager.isDebugEnabled();
export const isTTAMVerboseLoggingEnabled = () => ttamEnvironmentManager.isVerboseLoggingEnabled();
export const isTTAMScreenshotEnabled = () => ttamEnvironmentManager.isScreenshotEnabled();
export const isTTAMVideoEnabled = () => ttamEnvironmentManager.isVideoEnabled();

// Export environment configuration functions
export const getEnvironmentConfig = (env: string) => ttamEnvironmentManager.getEnvironmentConfig(env);
export const getCurrentEnvironment = () => ttamEnvironmentManager.getCurrentEnvironmentConfig();
