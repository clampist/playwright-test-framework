import { test, expect } from '@playwright/test';

/**
 * API tests for team project
 * These tests verify API endpoints work correctly
 */
test.describe('API Tests', () => {
  
  test('should return correct user data from API', async ({ request }) => {
    // Test GET request to user API
    const response = await request.get('/api/users/1');
    
    expect(response.status()).toBe(200);
    
    const userData = await response.json();
    expect(userData).toHaveProperty('id');
    expect(userData).toHaveProperty('username');
    expect(userData).toHaveProperty('email');
  });

  test('should create new user via API', async ({ request }) => {
    // Test POST request to create user
    const newUser = {
      username: 'newuser',
      email: 'newuser@example.com',
      password: 'password123'
    };
    
    const response = await request.post('/api/users', {
      data: newUser
    });
    
    expect(response.status()).toBe(201);
    
    const createdUser = await response.json();
    expect(createdUser.username).toBe(newUser.username);
    expect(createdUser.email).toBe(newUser.email);
    expect(createdUser).toHaveProperty('id');
  });

  test('should update user via API', async ({ request }) => {
    // Test PUT request to update user
    const updatedData = {
      username: 'updateduser',
      email: 'updated@example.com'
    };
    
    const response = await request.put('/api/users/1', {
      data: updatedData
    });
    
    expect(response.status()).toBe(200);
    
    const updatedUser = await response.json();
    expect(updatedUser.username).toBe(updatedData.username);
    expect(updatedUser.email).toBe(updatedData.email);
  });

  test('should delete user via API', async ({ request }) => {
    // Test DELETE request to remove user
    const response = await request.delete('/api/users/1');
    
    expect(response.status()).toBe(204);
    
    // Verify user is deleted
    const getResponse = await request.get('/api/users/1');
    expect(getResponse.status()).toBe(404);
  });

  test('should handle authentication correctly', async ({ request }) => {
    // Test API with authentication
    const loginResponse = await request.post('/api/auth/login', {
      data: {
        username: 'testuser',
        password: 'password123'
      }
    });
    
    expect(loginResponse.status()).toBe(200);
    
    const loginData = await loginResponse.json();
    expect(loginData).toHaveProperty('token');
    
    // Use token for authenticated request
    const authResponse = await request.get('/api/protected-data', {
      headers: {
        'Authorization': `Bearer ${loginData.token}`
      }
    });
    
    expect(authResponse.status()).toBe(200);
  });

  test('should handle validation errors correctly', async ({ request }) => {
    // Test API with invalid data
    const invalidUser = {
      username: '', // Invalid: empty username
      email: 'invalid-email', // Invalid: malformed email
      password: '123' // Invalid: too short password
    };
    
    const response = await request.post('/api/users', {
      data: invalidUser
    });
    
    expect(response.status()).toBe(400);
    
    const errorData = await response.json();
    expect(errorData).toHaveProperty('errors');
    expect(errorData.errors).toHaveProperty('username');
    expect(errorData.errors).toHaveProperty('email');
    expect(errorData.errors).toHaveProperty('password');
  });

  test('should handle rate limiting correctly', async ({ request }) => {
    // Test rate limiting by making multiple requests
    const requests = [];
    
    for (let i = 0; i < 10; i++) {
      requests.push(request.get('/api/rate-limited-endpoint'));
    }
    
    const responses = await Promise.all(requests);
    
    // First few requests should succeed
    expect(responses[0].status()).toBe(200);
    expect(responses[1].status()).toBe(200);
    
    // Later requests should be rate limited
    const rateLimitedResponse = responses.find(r => r.status() === 429);
    expect(rateLimitedResponse).toBeDefined();
  });

  test('should handle server errors gracefully', async ({ request }) => {
    // Test API endpoint that might cause server error
    const response = await request.get('/api/error-endpoint');
    
    // Should return 500 status for server errors
    expect(response.status()).toBe(500);
    
    const errorData = await response.json();
    expect(errorData).toHaveProperty('error');
    expect(errorData).toHaveProperty('message');
  });

  test('should support pagination correctly', async ({ request }) => {
    // Test paginated API endpoint
    const response = await request.get('/api/users?page=1&limit=10');
    
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('users');
    expect(data).toHaveProperty('pagination');
    expect(data.pagination).toHaveProperty('page');
    expect(data.pagination).toHaveProperty('limit');
    expect(data.pagination).toHaveProperty('total');
    expect(data.pagination).toHaveProperty('totalPages');
    
    // Verify pagination data
    expect(data.pagination.page).toBe(1);
    expect(data.pagination.limit).toBe(10);
    expect(Array.isArray(data.users)).toBe(true);
  });

  test('should support filtering and sorting', async ({ request }) => {
    // Test API with filtering and sorting
    const response = await request.get('/api/users?filter=active&sort=username&order=asc');
    
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('users');
    expect(Array.isArray(data.users)).toBe(true);
    
    // Verify sorting (usernames should be in ascending order)
    if (data.users.length > 1) {
      const usernames = data.users.map((user: any) => user.username);
      const sortedUsernames = [...usernames].sort();
      expect(usernames).toEqual(sortedUsernames);
    }
  });
});
