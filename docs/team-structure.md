# Multi-Team Test Framework Structure

## Overview

This document describes how multiple teams can use the core test framework while maintaining their own business logic and test implementations.

## Recommended Team Structure

```
your-org/
├── playwright-test-core/           # Core framework (shared)
│   ├── core/                       # Core functionality
│   ├── package.json
│   └── README.md
│
├── team-a-tests/                   # Team A's test project
│   ├── tests/
│   │   ├── pages/                  # Team A specific pages
│   │   ├── services/               # Team A business logic
│   │   ├── dsl/                    # Team A DSL
│   │   ├── data/                   # Team A test data
│   │   ├── config/                 # Team A configuration
│   │   └── specs/                  # Team A test specs
│   ├── package.json
│   └── playwright.config.ts
│
├── team-b-tests/                   # Team B's test project
│   ├── tests/
│   │   ├── pages/                  # Team B specific pages
│   │   ├── services/               # Team B business logic
│   │   ├── dsl/                    # Team B DSL
│   │   ├── data/                   # Team B test data
│   │   ├── config/                 # Team B configuration
│   │   └── specs/                  # Team B test specs
│   ├── package.json
│   └── playwright.config.ts
│
└── shared-test-utils/              # Shared utilities (optional)
    ├── common-pages/               # Common page objects
    ├── common-services/            # Common business services
    └── common-fixtures/            # Common test fixtures
```

## Team Project Structure

Each team should organize their test project as follows:

```
team-project/
├── tests/
│   ├── pages/                      # Page Object Models
│   │   ├── common/                 # Common pages (if any)
│   │   ├── feature-a/              # Feature-specific pages
│   │   ├── feature-b/              # Feature-specific pages
│   │   └── index.ts                # Page exports
│   │
│   ├── services/                   # Business Services
│   │   ├── auth/                   # Authentication services
│   │   ├── user/                   # User management services
│   │   ├── order/                  # Order management services
│   │   └── index.ts                # Service exports
│   │
│   ├── dsl/                        # Domain Specific Language
│   │   ├── user-dsl.ts             # User-related DSL
│   │   ├── order-dsl.ts            # Order-related DSL
│   │   └── index.ts                # DSL exports
│   │
│   ├── data/                       # Test Data
│   │   ├── users.ts                # User test data
│   │   ├── orders.ts               # Order test data
│   │   ├── products.ts             # Product test data
│   │   └── index.ts                # Data exports
│   │
│   ├── config/                     # Configuration
│   │   ├── environment.ts          # Environment config
│   │   ├── test-config.ts          # Test config
│   │   └── index.ts                # Config exports
│   │
│   ├── fixtures/                   # Test Fixtures
│   │   ├── auth.fixture.ts         # Authentication fixtures
│   │   ├── user.fixture.ts         # User fixtures
│   │   └── index.ts                # Fixture exports
│   │
│   ├── specs/                      # Test Specifications
│   │   ├── smoke/                  # Smoke tests
│   │   ├── regression/             # Regression tests
│   │   ├── e2e/                    # End-to-end tests
│   │   └── api/                    # API tests
│   │
│   └── utils/                      # Team-specific utilities
│       ├── team-helpers.ts         # Team helper functions
│       └── custom-assertions.ts    # Custom assertions
│
├── package.json                    # Team dependencies
├── playwright.config.ts            # Team configuration
├── tsconfig.json                   # TypeScript config
└── README.md                       # Team documentation
```

## Package.json for Team Projects

```json
{
  "name": "team-a-tests",
  "version": "1.0.0",
  "description": "Team A's test automation project",
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:ui": "playwright test --ui",
    "test:smoke": "playwright test tests/specs/smoke/",
    "test:regression": "playwright test tests/specs/regression/",
    "test:e2e": "playwright test tests/specs/e2e/",
    "test:api": "playwright test tests/specs/api/",
    "install:browsers": "playwright install",
    "lint": "eslint . --ext .ts",
    "lint:fix": "eslint . --ext .ts --fix"
  },
  "dependencies": {
    "@your-org/playwright-test-core": "^1.0.0",
    "@playwright/test": "^1.40.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0"
  }
}
```

## Importing Core Framework

In team projects, import the core framework like this:

```typescript
// Import core functionality
import { BasePage, TestDataFactory, retryOperation } from '@your-org/playwright-test-core';

// Import team-specific modules
import { LoginPage } from '../pages/auth/LoginPage';
import { UserService } from '../services/user/UserService';
import { UserDSL } from '../dsl/user-dsl';
import { TestData } from '../data/users';
```

## Configuration Management

Each team should have their own configuration:

```typescript
// tests/config/environment.ts
export const Environment = {
  development: {
    baseURL: 'http://localhost:3000',
    apiURL: 'http://localhost:3001',
    timeout: 5000
  },
  staging: {
    baseURL: 'https://staging.team-a.com',
    apiURL: 'https://api-staging.team-a.com',
    timeout: 10000
  },
  production: {
    baseURL: 'https://team-a.com',
    apiURL: 'https://api.team-a.com',
    timeout: 15000
  }
};
```

## Best Practices for Teams

### 1. **Naming Conventions**
- Use team prefix for page objects: `TeamALoginPage`
- Use team prefix for services: `TeamAUserService`
- Use team prefix for DSL: `TeamAUserDSL`

### 2. **Module Organization**
- Group related functionality in subdirectories
- Use index.ts files for clean imports
- Keep team-specific logic separate from core

### 3. **Configuration**
- Each team maintains their own environment config
- Use environment variables for sensitive data
- Share common configuration patterns

### 4. **Version Management**
- Pin core framework version in package.json
- Test core framework updates in staging
- Document breaking changes

### 5. **Documentation**
- Each team maintains their own README
- Document team-specific conventions
- Share best practices across teams

## Core Framework Updates

### 1. **Versioning Strategy**
- Use semantic versioning (MAJOR.MINOR.PATCH)
- Major version for breaking changes
- Minor version for new features
- Patch version for bug fixes

### 2. **Update Process**
1. Core team develops and tests changes
2. Publish new version to npm
3. Teams update dependency version
4. Teams test with new version
5. Teams deploy updated tests

### 3. **Breaking Changes**
- Provide migration guide
- Maintain backward compatibility when possible
- Give teams advance notice of changes

## Shared Resources

### 1. **Common Pages**
If multiple teams share similar pages, create shared page objects:

```typescript
// shared-test-utils/common-pages/BaseLoginPage.ts
import { BasePage } from '@your-org/playwright-test-core';

export abstract class BaseLoginPage extends BasePage {
  abstract get usernameInput(): Locator;
  abstract get passwordInput(): Locator;
  abstract get loginButton(): Locator;

  async login(username: string, password: string) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
```

### 2. **Common Services**
Create shared business services for common operations:

```typescript
// shared-test-utils/common-services/BaseAuthService.ts
import { BasePage } from '@your-org/playwright-test-core';

export abstract class BaseAuthService {
  constructor(protected page: BasePage) {}

  abstract login(username: string, password: string): Promise<void>;
  abstract logout(): Promise<void>;
  abstract verifyLoggedIn(): Promise<void>;
}
```

### 3. **Common Fixtures**
Share common test fixtures across teams:

```typescript
// shared-test-utils/common-fixtures/auth.fixture.ts
import { test as base } from '@playwright/test';

export const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    // Common authentication logic
    await use(page);
  }
});
```

## Migration Guide

When updating the core framework:

1. **Check Release Notes**
   - Review breaking changes
   - Check new features
   - Verify compatibility

2. **Update Dependencies**
   ```bash
   npm update @your-org/playwright-test-core
   ```

3. **Run Tests**
   ```bash
   npm test
   ```

4. **Fix Breaking Changes**
   - Update imports if needed
   - Update method calls if API changed
   - Update configuration if needed

5. **Deploy**
   - Deploy to staging first
   - Run full test suite
   - Deploy to production

This structure ensures that teams can work independently while benefiting from shared core functionality and best practices.
