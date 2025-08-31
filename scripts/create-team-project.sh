#!/bin/bash

# Team Project Creation Script
# This script creates a new team test project using the core framework

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Team Project Creation Script${NC}"
echo "This script will create a new team test project using the core framework"
echo ""

# Get team name
echo -e "${YELLOW}Enter team name (e.g., team-a, team-b, frontend-team):${NC}"
read TEAM_NAME

if [[ -z "$TEAM_NAME" ]]; then
    echo -e "${RED}❌ Error: Team name cannot be empty${NC}"
    exit 1
fi

# Convert team name to project name
PROJECT_NAME="${TEAM_NAME}-tests"
PROJECT_DIR="${PROJECT_NAME}"

echo -e "${BLUE}📁 Creating project: $PROJECT_NAME${NC}"

# Check if directory already exists
if [[ -d "$PROJECT_DIR" ]]; then
    echo -e "${RED}❌ Error: Directory $PROJECT_DIR already exists${NC}"
    exit 1
fi

# Create project directory
mkdir -p "$PROJECT_DIR"

# Copy template files
echo -e "${BLUE}📋 Copying template files...${NC}"
cp -r templates/team-project-template/* "$PROJECT_DIR/"

# Update package.json with team name
echo -e "${BLUE}📦 Updating package.json...${NC}"
sed -i.bak "s/team-project-tests/$PROJECT_NAME/g" "$PROJECT_DIR/package.json"
sed -i.bak "s/Team test automation project/$TEAM_NAME test automation project/g" "$PROJECT_DIR/package.json"
rm "$PROJECT_DIR/package.json.bak"

# Create team-specific directories
echo -e "${BLUE}📁 Creating team-specific directories...${NC}"
mkdir -p "$PROJECT_DIR/tests/pages/auth"
mkdir -p "$PROJECT_DIR/tests/pages/dashboard"
mkdir -p "$PROJECT_DIR/tests/pages/user"
mkdir -p "$PROJECT_DIR/tests/services/auth"
mkdir -p "$PROJECT_DIR/tests/services/user"
mkdir -p "$PROJECT_DIR/tests/data"
mkdir -p "$PROJECT_DIR/tests/config"
mkdir -p "$PROJECT_DIR/tests/fixtures"
mkdir -p "$PROJECT_DIR/tests/specs/smoke"
mkdir -p "$PROJECT_DIR/tests/specs/regression"
mkdir -p "$PROJECT_DIR/tests/specs/e2e"
mkdir -p "$PROJECT_DIR/tests/specs/api"
mkdir -p "$PROJECT_DIR/tests/utils"

# Create team-specific configuration files
echo -e "${BLUE}⚙️ Creating team configuration...${NC}"

# Environment configuration
cat > "$PROJECT_DIR/tests/config/environment.ts" << EOF
// Team-specific environment configuration
export const Environment = {
  development: {
    baseURL: 'http://localhost:3000',
    apiURL: 'http://localhost:3001',
    timeout: 5000,
    retries: 1,
    headless: false,
    slowMo: 1000
  },
  staging: {
    baseURL: 'https://staging.${TEAM_NAME}.com',
    apiURL: 'https://api-staging.${TEAM_NAME}.com',
    timeout: 10000,
    retries: 2,
    headless: true,
    slowMo: 0
  },
  production: {
    baseURL: 'https://${TEAM_NAME}.com',
    apiURL: 'https://api.${TEAM_NAME}.com',
    timeout: 15000,
    retries: 3,
    headless: true,
    slowMo: 0
  }
};

export function getCurrentEnvironment() {
  const env = process.env.NODE_ENV || 'development';
  return Environment[env as keyof typeof Environment] || Environment.development;
}
EOF

# Test configuration
cat > "$PROJECT_DIR/tests/config/test-config.ts" << EOF
// Team-specific test configuration
export const TestConfig = {
  browser: {
    chromium: {
      headless: true,
      slowMo: 0
    },
    firefox: {
      headless: true,
      slowMo: 0
    },
    webkit: {
      headless: true,
      slowMo: 0
    }
  },
  execution: {
    timeout: 30000,
    retries: 2,
    workers: 1,
    reporter: ['html', 'json', 'junit']
  },
  screenshot: {
    enabled: true,
    path: 'test-results/screenshots',
    fullPage: true
  },
  video: {
    enabled: true,
    path: 'test-results/videos'
  }
};

export function getTestConfig() {
  return TestConfig;
}
EOF

# Create team-specific test data
echo -e "${BLUE}📊 Creating team test data...${NC}"
cat > "$PROJECT_DIR/tests/data/users.ts" << EOF
// Team-specific user test data
export const TeamUserData = {
  validUser: {
    username: '${TEAM_NAME}-user',
    email: '${TEAM_NAME}-user@example.com',
    password: 'password123'
  },
  adminUser: {
    username: '${TEAM_NAME}-admin',
    email: '${TEAM_NAME}-admin@example.com',
    password: 'admin123'
  },
  testUser: {
    username: '${TEAM_NAME}-test',
    email: '${TEAM_NAME}-test@example.com',
    password: 'test123'
  }
};
EOF

# Create team-specific README
echo -e "${BLUE}📝 Creating team README...${NC}"
cat > "$PROJECT_DIR/README.md" << EOF
# ${TEAM_NAME} Test Automation Project

This is the test automation project for ${TEAM_NAME} using the core Playwright test framework.

## Project Structure

\`\`\`
tests/
├── pages/              # Page Object Models
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Dashboard pages
│   └── user/           # User management pages
├── services/           # Business Services
│   ├── auth/           # Authentication services
│   └── user/           # User management services
├── dsl/                # Domain Specific Language
├── data/               # Test Data
├── config/             # Configuration
├── fixtures/           # Test Fixtures
├── specs/              # Test Specifications
│   ├── smoke/          # Smoke tests
│   ├── regression/     # Regression tests
│   ├── e2e/            # End-to-end tests
│   └── api/            # API tests
└── utils/              # Team-specific utilities
\`\`\`

## Quick Start

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Install browsers:
   \`\`\`bash
   npm run install:browsers
   \`\`\`

3. Run tests:
   \`\`\`bash
   npm test
   \`\`\`

## Available Scripts

- \`npm test\` - Run all tests
- \`npm run test:headed\` - Run tests with browser visible
- \`npm run test:ui\` - Run tests in UI mode
- \`npm run test:smoke\` - Run smoke tests only
- \`npm run test:regression\` - Run regression tests only
- \`npm run test:e2e\` - Run end-to-end tests only
- \`npm run test:api\` - Run API tests only

## Configuration

Team-specific configuration is located in \`tests/config/\`:
- \`environment.ts\` - Environment-specific settings
- \`test-config.ts\` - Test execution settings

## Core Framework

This project uses the core Playwright test framework:
\`\`\`typescript
import { BasePage, TestDataFactory } from '@your-org/playwright-test-core';
\`\`\`

## Team Conventions

- Use team prefix for page objects: \`${TEAM_NAME}LoginPage\`
- Use team prefix for services: \`${TEAM_NAME}UserService\`
- Use team prefix for DSL: \`${TEAM_NAME}UserDSL\`
- Group related functionality in subdirectories
- Use index.ts files for clean imports

## Contributing

1. Follow the team's coding conventions
2. Write tests for new features
3. Update documentation as needed
4. Run linting before committing: \`npm run lint\`
EOF

# Create .gitignore
echo -e "${BLUE}📋 Creating .gitignore...${NC}"
cat > "$PROJECT_DIR/.gitignore" << EOF
# Dependencies
node_modules/

# Test results
test-results/
playwright-report/
playwright/.cache/

# Environment variables
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Build output
dist/
build/

# Coverage
coverage/
*.lcov
EOF

# Create TypeScript configuration
echo -e "${BLUE}⚙️ Creating TypeScript configuration...${NC}"
cat > "$PROJECT_DIR/tsconfig.json" << EOF
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM"],
    "module": "commonjs",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "baseUrl": "./",
    "paths": {
      "@/*": ["./tests/*"],
      "@pages/*": ["./tests/pages/*"],
      "@services/*": ["./tests/services/*"],
      "@dsl/*": ["./tests/dsl/*"],
      "@data/*": ["./tests/data/*"],
      "@config/*": ["./tests/config/*"],
      "@fixtures/*": ["./tests/fixtures/*"],
      "@utils/*": ["./tests/utils/*"]
    }
  },
  "include": [
    "tests/**/*",
    "playwright.config.ts"
  ],
  "exclude": [
    "node_modules",
    "test-results",
    "playwright-report"
  ]
}
EOF

# Create ESLint configuration
echo -e "${BLUE}📝 Creating ESLint configuration...${NC}"
cat > "$PROJECT_DIR/.eslintrc.js" << EOF
module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    '@typescript-eslint/recommended',
  ],
  env: {
    node: true,
    es6: true,
  },
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
  },
};
EOF

# Create Prettier configuration
echo -e "${BLUE}🎨 Creating Prettier configuration...${NC}"
cat > "$PROJECT_DIR/.prettierrc" << EOF
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
EOF

# Initialize git repository
echo -e "${BLUE}📦 Initializing git repository...${NC}"
cd "$PROJECT_DIR"
git init
git add .
git commit -m "Initial commit: ${TEAM_NAME} test project setup"

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install

echo -e "${GREEN}✅ Team project created successfully!${NC}"
echo ""
echo -e "${BLUE}📁 Project location: $PROJECT_DIR${NC}"
echo -e "${BLUE}🚀 Next steps:${NC}"
echo "1. cd $PROJECT_DIR"
echo "2. npm run install:browsers"
echo "3. npm test"
echo ""
echo -e "${YELLOW}📝 Don't forget to:${NC}"
echo "- Update the base URL in tests/config/environment.ts"
echo "- Add your team-specific page objects"
echo "- Add your team-specific services"
echo "- Add your team-specific test data"
echo "- Configure your CI/CD pipeline"
