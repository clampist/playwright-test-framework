#!/bin/bash

# Environment Setup Script for TTAM Test Framework
# This script helps set up the environment configuration for both core and TTAM layers

set -e

echo "🚀 Setting up TTAM Test Environment..."

# Function to setup environment file
setup_env_file() {
    local template_file=$1
    local target_file=$2
    local description=$3
    
    echo ""
    echo "📋 Setting up $description..."
    
    # Check if target file already exists
    if [ -f "$target_file" ]; then
        echo "⚠️  $target_file already exists!"
        read -p "Do you want to overwrite it? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            echo "⏭️  Skipping $target_file setup."
            return 0
        fi
    fi
    
    # Copy template to target file
    if [ -f "$template_file" ]; then
        cp "$template_file" "$target_file"
        echo "✅ Created $target_file from $template_file template"
        
        # Make file writable
        chmod 600 "$target_file"
    else
        echo "❌ $template_file template not found!"
        return 1
    fi
}

# Setup core environment file
setup_env_file "env.example" ".env" "Core Environment (.env)"

# Setup TTAM environment file
setup_env_file "tests/ttam/env.ttam.example" "tests/ttam/.env.ttam" "TTAM Environment (.env.ttam)"

echo ""
echo "📝 Next steps:"
echo "1. Edit .env file with your core framework configuration values"
echo "2. Edit tests/ttam/.env.ttam file with your TTAM-specific configuration"
echo "3. Update TikTok Ads AADVID in tests/ttam/.env.ttam (required for campaign tests)"
echo "4. Configure BASE_URL and other settings as needed"
echo "5. Run tests with: npm test"
echo ""
echo "🔒 Security reminder:"
echo "- Never commit .env or .env.ttam files to version control"
echo "- Use strong passwords and secure API tokens"
echo "- Regularly rotate sensitive credentials"
echo ""
echo "📁 Environment files created:"
echo "- .env (Core framework configuration)"
echo "- tests/ttam/.env.ttam (TTAM business layer configuration)"
echo ""
echo "✨ Environment setup complete!"
