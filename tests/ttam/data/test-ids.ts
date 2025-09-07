// TTAM team test IDs for TikTok Ads campaign creation
// Contains all test IDs used for element selection in TikTok Ads

export const testIds = {
  Campaign: {
    objective_video_views: 'campaign_objective_updateObjectiveType4',
    CBO_daily_budget: 'create_campaign_CBO_daily_budget',
    continue_button: 'common_next_button',
    menu_fallback: 'ks-text-index-o9Z3fb', // Fallback selector for campaign menu
  },
  AdGroup: {
    continue_button: 'common_next_button',
  },
  Creative: {
    add_tiktok_post: 'creative_detail_nonAcoSingleVideoNativeLibrary',
    library_item_0: 'creative_material_libraryItem0',
    library_confirm: 'creative_detail_libraryConfirm',
    publish_all: 'common_next_button',
  },
};

/**
 * Test IDs Type Definitions
 * Provides type safety for test ID usage
 */
export interface CampaignTestIds {
  objective_video_views: string;
  CBO_daily_budget: string;
  continue_button: string;
  menu_fallback: string;
}

export interface AdGroupTestIds {
  continue_button: string;
}

export interface CreativeTestIds {
  add_tiktok_post: string;
  library_item_0: string;
  library_confirm: string;
  publish_all: string;
}

export interface TestIds {
  Campaign: CampaignTestIds;
  AdGroup: AdGroupTestIds;
  Creative: CreativeTestIds;
}

/**
 * Get test ID by category and key
 */
export function getTestId(category: keyof TestIds, key: string): string {
  return (testIds[category] as any)[key];
}

/**
 * Get all campaign test IDs
 */
export function getCampaignTestIds(): CampaignTestIds {
  return testIds.Campaign;
}

/**
 * Get all ad group test IDs
 */
export function getAdGroupTestIds(): AdGroupTestIds {
  return testIds.AdGroup;
}

/**
 * Get all creative test IDs
 */
export function getCreativeTestIds(): CreativeTestIds {
  return testIds.Creative;
}
