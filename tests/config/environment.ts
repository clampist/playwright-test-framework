// Test environment configuration management
// This file contains test-related environment configuration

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
    baseURL: 'https://staging.example.com',
    apiURL: 'https://api-staging.example.com',
    timeout: 10000,
    retries: 2,
    headless: true,
    slowMo: 0
  },
  production: {
    baseURL: 'https://example.com',
    apiURL: 'https://api.example.com',
    timeout: 15000,
    retries: 3,
    headless: true,
    slowMo: 0
  }
};

// Get current environment configuration
export function getCurrentEnvironment() {
  const env = process.env.NODE_ENV || 'development';
  return Environment[env as keyof typeof Environment] || Environment.development;
}

// Get specific environment configuration
export function getEnvironmentConfig(env: keyof typeof Environment) {
  return Environment[env];
}

// Environment configuration type
export type EnvironmentConfig = {
  baseURL: string;
  apiURL: string;
  timeout: number;
  retries: number;
  headless: boolean;
  slowMo: number;
};
