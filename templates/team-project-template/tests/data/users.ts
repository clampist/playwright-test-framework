// Team-specific user test data
export const TeamUserData = {
  validUser: {
    username: 'team-user',
    email: 'team-user@example.com',
    password: 'password123'
  },
  adminUser: {
    username: 'team-admin',
    email: 'team-admin@example.com',
    password: 'admin123'
  },
  testUser: {
    username: 'team-test',
    email: 'team-test@example.com',
    password: 'test123'
  },
  invalidUser: {
    username: 'invalid',
    email: 'invalid@example.com',
    password: 'wrongpassword'
  }
};

// User roles for testing
export const UserRoles = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest',
  MODERATOR: 'moderator'
};

// User permissions
export const UserPermissions = {
  READ: 'read',
  WRITE: 'write',
  DELETE: 'delete',
  ADMIN: 'admin'
};

// User profile data
export const UserProfileData = {
  firstName: 'Team',
  lastName: 'User',
  phone: '+1234567890',
  address: {
    street: '123 Test Street',
    city: 'Test City',
    state: 'Test State',
    zipCode: '12345',
    country: 'Test Country'
  },
  preferences: {
    language: 'en',
    timezone: 'UTC',
    notifications: true
  }
};
