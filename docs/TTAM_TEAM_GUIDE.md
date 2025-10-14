# TTAM Team Test Automation Guide

## Overview

This document provides comprehensive guidance for the TTAM (TikTok Ads Management) team's test automation project. It covers the team's specific implementation, architecture, configuration, and best practices using the core Playwright test framework.

## 🎥 Demo Video

Watch the TTAM test automation framework in action to see how it works:

<div align="center">
  <video width="100%" height="auto" controls preload="metadata" style="max-width: 800px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <source src="https://krevy.me/assets/qa/ttam-playwright-example.mp4" type="video/mp4">
    <p>Your browser doesn't support HTML5 video. <a href="https://krevy.me/assets/qa/ttam-playwright-example.mp4">Click here to download the video</a>.</p>
  </video>
</div>

<br>

> 💡 **Tip**: If you don't see the video player above, you can [**watch it directly here**](https://krevy.me/assets/qa/ttam-playwright-example.mp4).

**This demo showcases:**
- 🎯 Complete campaign creation workflow
- 📄 Page Object Model implementation
- 🔧 Business Service layer usage
- 📝 DSL (Domain Specific Language) test examples
- 🐛 Debugging and test execution

## Project Structure

```
tests/ttam/
├── pages/              # Page Object Models
│   ├── CampaignPage.ts # TikTok Ads campaign creation page
│   ├── AdGroupPage.ts  # TikTok Ads ad group page
│   └── CreativePage.ts # TikTok Ads creative page
├── services/           # Business Services
│   └── CampaignService.ts # Complete campaign creation service
├── dsl/                # Domain Specific Language
│   └── TTAMDSL.ts      # High-level business operations
├── data/               # Test Data
│   └── test-ids.ts     # TikTok Ads test IDs and configuration
├── config/             # Configuration
│   ├── environment.ts  # Environment settings
│   └── test-config.ts  # Test execution settings
├── fixtures/           # Test Fixtures
│   └── ttam.fixture.ts # TTAM-specific test fixtures
├── specs/              # Test Specifications
│   ├── ttam-video-views.spec.ts    # Video views campaign test
│   └── ttam-dsl-example.spec.ts    # DSL usage examples
└── utils/              # TTAM-specific utilities
    └── ttam-helpers.ts # TikTok Ads helper functions
```

## Quick Start

### 1. Environment Setup

```bash
# Copy environment configuration
cp env.local .env

# Update configuration values
# Edit .env file with your TikTok Ads credentials
```

### 2. Required Environment Variables

```bash
# TikTok Ads Configuration (Required)
AADVID=your_tiktok_ads_account_id_here

# Test Environment Configuration
BASE_URL=https://ads.tiktok.com
NODE_ENV=development
HEADLESS=false
SLOW_MO=1000

# Test Execution Configuration
API_TIMEOUT=15000
TEST_RETRIES=2
```

### 3. Install Dependencies

```bash
npm install
npm run install:browsers
```

### 4. Run TTAM Tests

```bash
# Run all TTAM tests
npm test -- tests/ttam/

# Run with browser visible
npm run test:headed -- tests/ttam/

# Run in UI mode
npm run test:ui -- tests/ttam/
```

## Architecture Overview

The TTAM test framework follows a layered architecture:

### 1. Core Layer (Inherited)
- **BasePage**: Encapsulates Playwright core API
- **helpers**: Generic utility functions
- **TestDataFactory**: Dynamic test data generation
- **Environment Management**: Centralized configuration

### 2. Business Logic Layer (TTAM-specific)
- **Page Layer**: Page Object Models for TikTok Ads UI
- **Service Layer**: Business process encapsulation
- **DSL Layer**: High-level, business-oriented test methods
- **Data Layer**: TikTok Ads-specific test data and IDs

## Core Components

### 1. Page Object Models

#### CampaignPage
Handles TikTok Ads campaign creation page interactions:

```typescript
import { CampaignPage } from '../pages/CampaignPage';

const campaignPage = new CampaignPage(page);
await campaignPage.selectObjective('video_views');
await campaignPage.setDailyBudget('5000');
await campaignPage.clickContinue();
```

#### AdGroupPage
Manages ad group configuration:

```typescript
import { AdGroupPage } from '../pages/AdGroupPage';

const adGroupPage = new AdGroupPage(page);
await adGroupPage.configureTargeting();
await adGroupPage.setBidding();
await adGroupPage.clickContinue();
```

#### CreativePage
Handles creative setup and management:

```typescript
import { CreativePage } from '../pages/CreativePage';

const creativePage = new CreativePage(page);
await creativePage.addTikTokPost();
await creativePage.configureCreative();
await creativePage.publishAll();
```

### 2. Business Services

#### CampaignService
Complete campaign creation workflow:

```typescript
import { CampaignService } from '../services/CampaignService';

const campaignService = new CampaignService(page);

// Create video views campaign with cleanup
await campaignService.createCampaignWithCleanup(
  '5000', // Daily budget
  process.env.AADVID || '' // AADVID from environment
);

// Create campaign without cleanup (for testing)
await campaignService.createVideoViewsCampaign('5000');
```

### 3. Domain Specific Language (DSL)

#### TTAMDSL
High-level, business-oriented test methods:

```typescript
import { TTAMDSL } from '../dsl/TTAMDSL';

const ttam = new TTAMDSL(page);

// Complete campaign workflow
await ttam.completeCampaignWorkflow('5000', aadvid);

// Login and navigate
await ttam.loginAndNavigateToCampaignCreation(aadvid);

// Create campaign with specific settings
await ttam.createVideoViewsCampaign({
  budget: '5000',
  targeting: 'broad',
  creative: 'single_video'
});
```

### 4. Test Data Management

#### Centralized Configuration
All TikTok Ads test IDs, URLs, and API endpoints are centralized in `test-ids.ts`:

```typescript
import { testIds, apiEndpoints, ttamUrls, urlBuilders } from '../data/test-ids';

// Use test IDs
await page.getByTestId(testIds.Campaign.continue_button).click();

// Use API endpoints
await page.waitForResponse(resp => resp.url().includes(apiEndpoints.campaign_save));

// Use URL builders
const url = urlBuilders.campaignCreation(aadvid);
await page.goto(url);
```

#### Configuration Structure
```typescript
// Test IDs for all TikTok Ads components
export const testIds = {
  Campaign: {
    objective_video_views: 'campaign_objective_video_views',
    CBO_daily_budget: 'campaign_cbo_daily_budget',
    continue_button: 'common_next_button'
  },
  AdGroup: {
    continue_button: 'common_next_button'
  },
  Creative: {
    add_tiktok_post: 'creative_detail_nonAcoSingleVideoNativeLibrary',
    publish_all: 'common_next_button'
  }
};

// API endpoints
export const apiEndpoints = {
  campaign_save: '/api/v4/i18n/creation/ad_snap/save/',
  creative_save: '/api/v4/i18n/creation/creative_snap/save/',
  adgroup_save: '/api/v4/i18n/creation/adgroup_snap/save/'
};

// TikTok Ads URLs
export const ttamUrls = {
  base_url: 'https://ads.tiktok.com',
  staging_url: 'https://ads-staging.tiktok.com',
  campaign_creation_path: '/i18n/creation/1nn/create/campaign'
};

// URL builders
export const urlBuilders = {
  campaignCreation: (aadvid: string, baseUrl?: string) => 
    `${baseUrl || ttamUrls.base_url}${ttamUrls.campaign_creation_path}?aadvid=${aadvid}`
};
```

### 5. Helper Functions

#### TTAM-specific Utilities
```typescript
import { TTAMHelpers } from '../utils/ttam-helpers';

const helpers = new TTAMHelpers(page);

// Connect to existing browser for debugging
await helpers.connectToExistingBrowser();

// Navigate to campaign creation
await helpers.navigateToCampaignCreation(aadvid);

// Validate API response
await helpers.validateApiResponse('/api/v4/i18n/creation/ad_snap/save/');

// Exit campaign creation flow
await helpers.exitCampaignCreation();
```

## Configuration Management

### Environment Configuration

#### Development Environment
```bash
NODE_ENV=development
BASE_URL=https://ads.tiktok.com
HEADLESS=false
SLOW_MO=1000
DEBUG_MODE=true
```

#### Staging Environment
```bash
NODE_ENV=staging
BASE_URL=https://ads-staging.tiktok.com
HEADLESS=true
SLOW_MO=0
```

#### Production Environment
```bash
NODE_ENV=production
BASE_URL=https://ads.tiktok.com
HEADLESS=true
SLOW_MO=0
CI=true
```

### Test Configuration

#### Security Settings
```typescript
security: {
  enabled: false,
  checkForVulnerabilities: true,
  allowedDomains: ['ads.tiktok.com', 'ads-staging.tiktok.com', '127.0.0.1', 'localhost']
}
```

#### Timeout Settings
```typescript
timeouts: {
  default: 30000,
  api: 15000,
  navigation: 60000
}
```

## Usage Examples

### 1. Basic Test Using Page Objects

```typescript
import { test, expect } from '@playwright/test';
import { CampaignPage } from '../pages/CampaignPage';

test('should create video views campaign', async ({ page }) => {
  const campaignPage = new CampaignPage(page);
  
  await campaignPage.navigateToCampaignCreation(process.env.AADVID || '');
  await campaignPage.selectObjective('video_views');
  await campaignPage.setDailyBudget('5000');
  await campaignPage.clickContinue();
  
  await expect(page).toHaveURL(/adgroup/);
});
```

### 2. Test Using Business Service

```typescript
import { test, expect } from '@playwright/test';
import { CampaignService } from '../services/CampaignService';

test('should create campaign with cleanup', async ({ page }) => {
  const campaignService = new CampaignService(page);
  
  await campaignService.createCampaignWithCleanup(
    '5000',
    process.env.AADVID || ''
  );
  
  // Test assertions
  await expect(page).toHaveURL(/dashboard/);
});
```

### 3. Test Using DSL

```typescript
import { test, expect } from '@playwright/test';
import { TTAMDSL } from '../dsl/TTAMDSL';

test('should complete campaign workflow using DSL', async ({ page }) => {
  const ttam = new TTAMDSL(page);
  
  await ttam.completeCampaignWorkflow('5000', process.env.AADVID || '');
  
  // Verify campaign creation success
  await expect(page).toHaveURL(/dashboard/);
});
```

### 4. Data-Driven Test

```typescript
import { test, expect } from '@playwright/test';
import { TTAMDSL } from '../dsl/TTAMDSL';
import { TestDataFactory } from '../../../core/test-data-factory';

test('data-driven campaign creation', async ({ page }) => {
  const ttam = new TTAMDSL(page);
  const campaignData = TestDataFactory.createObject(() => ({
    budget: TestDataFactory.createNumber(1000, 10000).toString(),
    objective: 'video_views'
  }), 3);
  
  for (const data of campaignData) {
    await ttam.createVideoViewsCampaign({
      budget: data.budget,
      objective: data.objective
    });
  }
});
```

## Best Practices

### 1. **Use Centralized Configuration**
Always use centralized test IDs and URLs:

```typescript
// Good
import { testIds, urlBuilders } from '../data/test-ids';
await page.getByTestId(testIds.Campaign.continue_button).click();

// Avoid
await page.getByTestId('common_next_button').click();
```

### 2. **Leverage Business Services**
Use services for complete workflows:

```typescript
// Good
const campaignService = new CampaignService(page);
await campaignService.createCampaignWithCleanup('5000', aadvid);

// Avoid
// Direct page object calls for complex workflows
```

### 3. **Use DSL for Readability**
Use DSL for business-oriented tests:

```typescript
// Good
await ttam.completeCampaignWorkflow('5000', aadvid);

// Avoid
// Multiple service calls for simple business operations
```

### 4. **Environment Configuration**
Use environment variables for configuration:

```typescript
// Good
const aadvid = process.env.AADVID || '';

// Avoid
const aadvid = 'hardcoded_aadvid';
```

### 5. **Error Handling**
Implement proper error handling and cleanup:

```typescript
test('campaign creation with error handling', async ({ page }) => {
  const campaignService = new CampaignService(page);
  
  try {
    await campaignService.createVideoViewsCampaign('5000');
  } catch (error) {
    // Log error and cleanup
    await campaignService.exitCampaignCreation();
    throw error;
  }
});
```

## Debugging

### 1. **Browser Debug Mode**
```bash
# Run with browser visible
npm run test:headed -- tests/ttam/

# Run in UI mode
npm run test:ui -- tests/ttam/
```

### 2. **CDP Connection**
```typescript
import { TTAMHelpers } from '../utils/ttam-helpers';

const helpers = new TTAMHelpers(page);
await helpers.connectToExistingBrowser('http://127.0.0.1:9222');
```

### 3. **Screenshots**
```typescript
import { takeScreenshot } from '../../../core/helpers';

await takeScreenshot(page, 'campaign-creation-step');
```

### 4. **Network Monitoring**
```typescript
// Monitor API calls
await page.waitForResponse(resp => resp.url().includes('/api/v4/i18n/creation/ad_snap/save/'));
```

## Troubleshooting

### Common Issues

1. **Authentication Failures**
   - Verify TikTok Ads credentials in `.env`
   - Check AADVID validity
   - Ensure API tokens are current

2. **Test Timeouts**
   - Increase `API_TIMEOUT` value
   - Check network connectivity
   - Verify TikTok Ads URL accessibility

3. **Element Not Found**
   - Update test IDs in `test-ids.ts`
   - Check for UI changes
   - Verify page load completion

4. **Configuration Issues**
   - Ensure `.env` file is in project root
   - Verify environment variable names
   - Restart test runner after changes

## Team Conventions

### 1. **Naming Conventions**
- Use TTAM prefix for page objects: `CampaignPage`, `AdGroupPage`, `CreativePage`
- Use TTAM prefix for services: `CampaignService`
- Use TTAM prefix for DSL: `TTAMDSL`
- Use TTAM prefix for helpers: `TTAMHelpers`

### 2. **File Organization**
- Group related functionality in subdirectories
- Use `index.ts` files for clean imports
- Keep TTAM-specific logic separate from core

### 3. **Documentation**
- Update test IDs when UI changes
- Document new business workflows
- Keep README files current

### 4. **Version Control**
- Never commit `.env` files
- Use `env.local` as template
- Document environment variable changes

## Available Scripts

- `npm test -- tests/ttam/` - Run all TTAM tests
- `npm run test:headed -- tests/ttam/` - Run TTAM tests with browser visible
- `npm run test:ui -- tests/ttam/` - Run TTAM tests in UI mode
- `npm run test:debug -- tests/ttam/` - Run TTAM tests in debug mode

## Contributing

1. Follow TTAM team coding conventions
2. Write tests for new TikTok Ads features
3. Update test IDs in `test-ids.ts` when UI changes
4. Run linting before committing: `npm run lint`
5. Update documentation for new features
6. Test in multiple environments before merging

## Migration History

The TTAM test framework was successfully migrated from a basic Playwright implementation to a comprehensive layered architecture:

- **22 new files created** with proper separation of concerns
- **Centralized configuration** for all TikTok Ads test data
- **Business service layer** for complete workflow encapsulation
- **DSL layer** for readable, business-oriented tests
- **Type-safe interfaces** for all configuration objects
- **Environment-specific configuration** for different deployment stages

This architecture provides maintainable, scalable, and readable test automation for TikTok Ads Management workflows.
