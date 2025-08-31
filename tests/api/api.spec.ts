import { test, expect } from '@playwright/test';
import { TestData } from '../utils/test-data';

test.describe('API Tests', () => {
  const baseURL = 'http://localhost:3001/api';

  test('should get user profile', async ({ request }) => {
    const response = await request.get(`${baseURL}/users/profile`, {
      headers: {
        'Authorization': 'Bearer test-token'
      }
    });

    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('username');
    expect(data).toHaveProperty('email');
  });

  test('should create new user', async ({ request }) => {
    const userData = {
      username: `test-${Date.now()}`,
      email: `test-${Date.now()}@example.com`,
      password: 'password123'
    };

    const response = await request.post(`${baseURL}/users`, {
      data: userData
    });

    expect(response.status()).toBe(201);
    
    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data.username).toBe(userData.username);
    expect(data.email).toBe(userData.email);
  });

  test('should update user profile', async ({ request }) => {
    const updateData = {
      name: 'Updated Name',
      bio: 'Updated bio'
    };

    const response = await request.put(`${baseURL}/users/profile`, {
      headers: {
        'Authorization': 'Bearer test-token'
      },
      data: updateData
    });

    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data.name).toBe(updateData.name);
    expect(data.bio).toBe(updateData.bio);
  });

  test('should delete user', async ({ request }) => {
    const response = await request.delete(`${baseURL}/users/123`, {
      headers: {
        'Authorization': 'Bearer test-token'
      }
    });

    expect(response.status()).toBe(204);
  });

  test('should handle invalid authentication', async ({ request }) => {
    const response = await request.get(`${baseURL}/users/profile`, {
      headers: {
        'Authorization': 'Bearer invalid-token'
      }
    });

    expect(response.status()).toBe(401);
  });

  test('should validate required fields', async ({ request }) => {
    const invalidData = {
      username: '', // 空用户名
      email: 'invalid-email', // 无效邮箱
      password: '123' // 密码太短
    };

    const response = await request.post(`${baseURL}/users`, {
      data: invalidData
    });

    expect(response.status()).toBe(400);
    
    const data = await response.json();
    expect(data).toHaveProperty('errors');
    expect(Array.isArray(data.errors)).toBe(true);
  });
});
