// TTAM Paths Configuration
// Contains all TikTok Ads page paths and routes

/**
 * TikTok Ads Page Paths
 * These are the page paths actually used in the current tests
 */
export const pagePaths = {
  // Campaign creation path (currently used)
  campaign_creation: '/i18n/creation/1nn/create/campaign',
};

/**
 * Page Paths Type Definition
 */
export interface PagePaths {
  campaign_creation: string;
}

/**
 * Get page path by key
 */
export function getPagePath(key: keyof PagePaths): string {
  return pagePaths[key];
}

/**
 * Get campaign creation path
 */
export function getCampaignCreationPath(): string {
  return pagePaths.campaign_creation;
}
