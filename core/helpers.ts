import { Page, Locator, expect } from '@playwright/test';

/**
 * Generic Utility Functions - Contains no business logic
 * Provides generic test helper functionality
 */

/**
 * 等待元素出现并可见
 */
export async function waitForElement(page: Page, selector: string, timeout: number = 5000): Promise<Locator> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible', timeout });
  return locator;
}

/**
 * 等待元素消失
 */
export async function waitForElementToDisappear(page: Page, selector: string, timeout: number = 5000): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'hidden', timeout });
}

/**
 * 随机延迟
 */
export async function randomDelay(min: number = 1000, max: number = 3000): Promise<void> {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  await new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * 生成随机字符串
 */
export function generateRandomString(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * 生成随机邮箱
 */
export function generateRandomEmail(): string {
  return `test-${generateRandomString()}@example.com`;
}

/**
 * 截取页面截图
 */
export async function takeScreenshot(page: Page, name: string): Promise<void> {
  await page.screenshot({ 
    path: `test-results/screenshots/${name}-${Date.now()}.png`,
    fullPage: true 
  });
}

/**
 * 验证页面URL
 */
export async function expectPageURL(page: Page, expectedURL: string | RegExp): Promise<void> {
  await expect(page).toHaveURL(expectedURL);
}

/**
 * 验证元素文本内容
 */
export async function expectElementText(locator: Locator, expectedText: string | RegExp): Promise<void> {
  await expect(locator).toHaveText(expectedText);
}

/**
 * 验证元素可见性
 */
export async function expectElementVisible(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible();
}

/**
 * 验证元素不可见
 */
export async function expectElementHidden(locator: Locator): Promise<void> {
  await expect(locator).toBeHidden();
}

/**
 * 点击元素并等待导航
 */
export async function clickAndWaitForNavigation(page: Page, locator: Locator): Promise<void> {
  await Promise.all([
    page.waitForLoadState('networkidle'),
    locator.click()
  ]);
}

/**
 * 填写表单字段
 */
export async function fillFormField(page: Page, selector: string, value: string): Promise<void> {
  const field = page.locator(selector);
  await field.fill(value);
}

/**
 * 选择下拉选项
 */
export async function selectDropdownOption(page: Page, selector: string, value: string): Promise<void> {
  const dropdown = page.locator(selector);
  await dropdown.selectOption(value);
}

/**
 * 检查元素是否存在
 */
export async function elementExists(page: Page, selector: string): Promise<boolean> {
  const locator = page.locator(selector);
  return await locator.count() > 0;
}

/**
 * 等待网络请求完成
 */
export async function waitForNetworkIdle(page: Page, timeout: number = 5000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * 模拟用户输入
 */
export async function typeWithDelay(page: Page, selector: string, text: string, delay: number = 100): Promise<void> {
  const field = page.locator(selector);
  await field.click();
  await field.clear();
  
  for (const char of text) {
    await field.type(char, { delay });
  }
}

/**
 * 重试操作
 */
export async function retryOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
      }
    }
  }
  
  throw lastError!;
}

/**
 * 等待条件满足
 */
export async function waitForCondition(
  condition: () => Promise<boolean>,
  timeout: number = 10000,
  interval: number = 100
): Promise<void> {
  const startTime = Date.now();
  
  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await new Promise(resolve => setTimeout(resolve, interval));
  }
  
  throw new Error(`Condition not met within ${timeout}ms`);
}

/**
 * 格式化日期时间
 */
export function formatDateTime(date: Date = new Date()): string {
  return date.toISOString().replace(/[:.]/g, '-');
}

/**
 * 生成唯一ID
 */
export function generateUniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 验证邮箱格式
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * 验证URL格式
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * 深度比较对象
 */
export function deepEqual(obj1: any, obj2: any): boolean {
  if (obj1 === obj2) return true;
  
  if (obj1 == null || obj2 == null) return false;
  
  if (typeof obj1 !== typeof obj2) return false;
  
  if (typeof obj1 !== 'object') return obj1 === obj2;
  
  if (Array.isArray(obj1) !== Array.isArray(obj2)) return false;
  
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  
  if (keys1.length !== keys2.length) return false;
  
  for (const key of keys1) {
    if (!keys2.includes(key)) return false;
    if (!deepEqual(obj1[key], obj2[key])) return false;
  }
  
  return true;
}

/**
 * 合并对象
 */
export function mergeObjects<T>(target: T, source: Partial<T>): T {
  return { ...target, ...source };
}

/**
 * 防抖函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * 节流函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
