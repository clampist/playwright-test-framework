// TTAM API Endpoints Configuration
// Contains all TikTok Ads API endpoint paths

/**
 * TikTok Ads API Endpoints
 * These are the API paths actually used in the current tests
 */
export const apiEndpoints = {
  // Campaign related endpoints (currently used)
  campaign_save: '/api/v4/i18n/creation/ad_snap/save/',
  
  // Ad Group related endpoints (currently used)
  adgroup_save: '/api/v4/i18n/creation/adgroup_snap/save/',
  
  // Creative related endpoints (currently used)
  creative_save: '/api/v4/i18n/creation/creative_snap/save/',
};

/**
 * API Endpoints Type Definition
 */
export interface ApiEndpoints {
  campaign_save: string;
  adgroup_save: string;
  creative_save: string;
}

/**
 * Get API endpoint by key
 */
export function getApiEndpoint(key: keyof ApiEndpoints): string {
  return apiEndpoints[key];
}

/**
 * Get campaign save endpoint
 */
export function getCampaignSaveEndpoint(): string {
  return apiEndpoints.campaign_save;
}

/**
 * Get ad group save endpoint
 */
export function getAdGroupSaveEndpoint(): string {
  return apiEndpoints.adgroup_save;
}

/**
 * Get creative save endpoint
 */
export function getCreativeSaveEndpoint(): string {
  return apiEndpoints.creative_save;
}
