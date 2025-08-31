#!/bin/bash

# Core Framework Publishing Script
# This script builds and publishes the core framework to npm

set -e

echo "🚀 Starting core framework publish process..."

# Check if we're on main branch
if [[ $(git branch --show-current) != "main" ]]; then
    echo "❌ Error: Must be on main branch to publish"
    exit 1
fi

# Check if there are uncommitted changes
if [[ -n $(git status --porcelain) ]]; then
    echo "❌ Error: There are uncommitted changes. Please commit or stash them first."
    exit 1
fi

# Check if user is logged in to npm
if ! npm whoami > /dev/null 2>&1; then
    echo "❌ Error: Not logged in to npm. Please run 'npm login' first."
    exit 1
fi

# Get current version
CURRENT_VERSION=$(node -p "require('./package.json').version")
echo "📦 Current version: $CURRENT_VERSION"

# Ask for new version
echo "Enter new version (patch/minor/major or specific version like 1.2.3):"
read NEW_VERSION

# Update version
npm version $NEW_VERSION --no-git-tag-version

# Get updated version
UPDATED_VERSION=$(node -p "require('./package.json').version")
echo "📦 New version: $UPDATED_VERSION"

# Build the project
echo "🔨 Building project..."
npm run build

# Run tests to ensure everything works
echo "🧪 Running tests..."
npm test

# Run type check
echo "🔍 Running type check..."
npm run type-check

# Run linting
echo "📝 Running linting..."
npm run lint

# Create git tag
echo "🏷️ Creating git tag..."
git add package.json
git commit -m "chore: bump version to $UPDATED_VERSION"
git tag "v$UPDATED_VERSION"

# Publish to npm
echo "📤 Publishing to npm..."
npm publish

# Push to git
echo "📤 Pushing to git..."
git push origin main
git push origin "v$UPDATED_VERSION"

echo "✅ Successfully published @your-org/playwright-test-core@$UPDATED_VERSION"

# Generate changelog
echo "📋 Generating changelog..."
echo "## Version $UPDATED_VERSION" >> CHANGELOG.md
echo "" >> CHANGELOG.md
echo "### Changes:" >> CHANGELOG.md
echo "- [Add your changes here]" >> CHANGELOG.md
echo "" >> CHANGELOG.md

echo "🎉 Publish process completed successfully!"
echo "📝 Don't forget to update the CHANGELOG.md with actual changes"
