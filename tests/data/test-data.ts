// Business-related test data management
// This file contains business data specific to the current project

export const TestData = {
  // User data
  users: {
    validUser: {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    },
    invalidUser: {
      username: 'invalid',
      email: 'invalid@example.com',
      password: 'wrongpassword'
    },
    adminUser: {
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123'
    }
  },

  // Search data
  search: {
    validQuery: 'playwright',
    invalidQuery: 'nonexistentterm',
    emptyQuery: ''
  },

  // Form data
  forms: {
    contact: {
      name: 'Test User',
      email: 'test@example.com',
      message: 'This is a test message'
    }
  },

  // URL data
  urls: {
    home: '/',
    about: '/about',
    contact: '/contact',
    login: '/login',
    register: '/register',
    dashboard: '/dashboard',
    profile: '/profile',
    settings: '/settings'
  },

  // Timeout settings
  timeouts: {
    short: 2000,
    medium: 5000,
    long: 10000
  },

  // Business configuration
  business: {
    companyName: 'Test Company',
    supportEmail: 'support@example.com',
    maxFileSize: 10485760, // 10MB
    allowedFileTypes: ['jpg', 'png', 'pdf', 'doc']
  }
};
