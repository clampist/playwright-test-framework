import { faker } from '@faker-js/faker';

/**
 * Test Data Factory - Generic Data Generation Tool
 * Provides dynamic test data generation capabilities, contains no business logic
 */
export class TestDataFactory {
  
  // ==================== 基础数据工厂 ====================

  /**
   * 生成随机字符串
   */
  static createString(length: number = 10, pattern?: string): string {
    if (pattern) {
      return faker.helpers.fromRegExp(pattern);
    }
    return faker.string.alphanumeric(length);
  }

  /**
   * 生成随机数字
   */
  static createNumber(min: number = 1, max: number = 100): number {
    return faker.number.int({ min, max });
  }

  /**
   * 生成随机布尔值
   */
  static createBoolean(): boolean {
    return faker.datatype.boolean();
  }

  /**
   * 生成随机日期
   */
  static createDate(startDate?: Date, endDate?: Date): Date {
    return faker.date.between({ from: startDate || '2020-01-01', to: endDate || new Date() });
  }

  /**
   * 生成随机邮箱
   */
  static createEmail(domain?: string): string {
    return faker.internet.email({ domain });
  }

  /**
   * 生成随机URL
   */
  static createUrl(): string {
    return faker.internet.url();
  }

  /**
   * 生成随机手机号
   */
  static createPhoneNumber(): string {
    return faker.phone.number();
  }

  /**
   * 生成随机姓名
   */
  static createName(): string {
    return faker.person.fullName();
  }

  /**
   * 生成随机用户名
   */
  static createUsername(): string {
    return faker.internet.userName();
  }

  /**
   * 生成随机密码
   */
  static createPassword(length: number = 12): string {
    return faker.internet.password({ length });
  }

  // ==================== 用户数据工厂 ====================

  /**
   * 生成用户数据
   */
  static createUser(overrides: Partial<UserData> = {}): UserData {
    return {
      username: faker.internet.userName(),
      email: faker.internet.email(),
      password: faker.internet.password({ length: 12 }),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      phone: faker.phone.number(),
      bio: faker.lorem.sentence(),
      ...overrides
    };
  }

  /**
   * 生成管理员用户数据
   */
  static createAdminUser(overrides: Partial<UserData> = {}): UserData {
    return this.createUser({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      firstName: '管理员',
      lastName: '系统',
      ...overrides
    });
  }

  /**
   * 生成测试用户数据
   */
  static createTestUser(overrides: Partial<UserData> = {}): UserData {
    return this.createUser({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      firstName: '测试',
      lastName: '用户',
      ...overrides
    });
  }

  /**
   * 生成多个用户数据
   */
  static createUsers(count: number, overrides: Partial<UserData> = {}): UserData[] {
    return Array.from({ length: count }, () => this.createUser(overrides));
  }

  // ==================== 表单数据工厂 ====================

  /**
   * 生成登录表单数据
   */
  static createLoginFormData(overrides: Partial<LoginFormData> = {}): LoginFormData {
    return {
      username: faker.internet.userName(),
      password: faker.internet.password(),
      rememberMe: faker.datatype.boolean(),
      ...overrides
    };
  }

  /**
   * 生成注册表单数据
   */
  static createRegistrationFormData(overrides: Partial<RegistrationFormData> = {}): RegistrationFormData {
    const password = faker.internet.password({ length: 12 });
    return {
      username: faker.internet.userName(),
      email: faker.internet.email(),
      password,
      confirmPassword: password,
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      agreeToTerms: true,
      ...overrides
    };
  }

  /**
   * 生成密码修改表单数据
   */
  static createPasswordChangeFormData(overrides: Partial<PasswordChangeFormData> = {}): PasswordChangeFormData {
    const newPassword = faker.internet.password({ length: 12 });
    return {
      currentPassword: faker.internet.password(),
      newPassword,
      confirmNewPassword: newPassword,
      ...overrides
    };
  }

  // ==================== 搜索数据工厂 ====================

  /**
   * 生成搜索查询数据
   */
  static createSearchQuery(overrides: Partial<SearchQuery> = {}): SearchQuery {
    return {
      query: faker.lorem.word(),
      category: faker.helpers.arrayElement(['users', 'posts', 'products']),
      filters: {
        dateRange: faker.helpers.arrayElement(['today', 'week', 'month', 'year']),
        sortBy: faker.helpers.arrayElement(['relevance', 'date', 'name'])
      },
      ...overrides
    };
  }

  /**
   * 生成搜索结果数据
   */
  static createSearchResults(count: number, overrides: Partial<SearchResult> = {}): SearchResult[] {
    return Array.from({ length: count }, () => ({
      id: faker.string.uuid(),
      title: faker.lorem.sentence(),
      description: faker.lorem.paragraph(),
      url: faker.internet.url(),
      score: faker.number.float({ min: 0, max: 1 }),
      ...overrides
    }));
  }

  // ==================== 通知数据工厂 ====================

  /**
   * 生成通知数据
   */
  static createNotification(overrides: Partial<NotificationData> = {}): NotificationData {
    return {
      id: faker.string.uuid(),
      type: faker.helpers.arrayElement(['info', 'warning', 'error', 'success']),
      title: faker.lorem.sentence(),
      message: faker.lorem.paragraph(),
      isRead: faker.datatype.boolean(),
      createdAt: faker.date.recent(),
      ...overrides
    };
  }

  /**
   * 生成多个通知数据
   */
  static createNotifications(count: number, overrides: Partial<NotificationData> = {}): NotificationData[] {
    return Array.from({ length: count }, () => this.createNotification(overrides));
  }

  // ==================== 文件数据工厂 ====================

  /**
   * 生成文件数据
   */
  static createFileData(overrides: Partial<FileData> = {}): FileData {
    return {
      name: faker.system.fileName(),
      size: faker.number.int({ min: 1024, max: 10485760 }), // 1KB to 10MB
      type: faker.helpers.arrayElement(['image/jpeg', 'image/png', 'application/pdf', 'text/plain']),
      path: faker.system.filePath(),
      ...overrides
    };
  }

  /**
   * 生成图片文件数据
   */
  static createImageFileData(overrides: Partial<FileData> = {}): FileData {
    return this.createFileData({
      type: faker.helpers.arrayElement(['image/jpeg', 'image/png', 'image/gif']),
      ...overrides
    });
  }

  // ==================== 地址数据工厂 ====================

  /**
   * 生成地址数据
   */
  static createAddress(overrides: Partial<AddressData> = {}): AddressData {
    return {
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      zipCode: faker.location.zipCode(),
      country: faker.location.country(),
      ...overrides
    };
  }

  // ==================== 边界值数据工厂 ====================

  /**
   * 生成边界值测试数据
   */
  static createBoundaryTestData(): BoundaryTestData {
    return {
      // 字符串边界值
      strings: {
        empty: '',
        minLength: 'a',
        maxLength: 'a'.repeat(1000),
        specialChars: '!@#$%^&*()_+-=[]{}|;:,.<>?',
        unicode: '测试文本🎉🚀',
        numbers: '123456789'
      },
      
      // 数字边界值
      numbers: {
        zero: 0,
        negative: -1,
        maxSafeInteger: Number.MAX_SAFE_INTEGER,
        minSafeInteger: Number.MIN_SAFE_INTEGER,
        infinity: Infinity,
        negativeInfinity: -Infinity,
        nan: NaN
      },
      
      // 邮箱边界值
      emails: {
        empty: '',
        invalid: 'invalid-email',
        withoutAt: 'testexample.com',
        withoutDomain: 'test@',
        longDomain: `test@${'a'.repeat(100)}.com`,
        unicode: '测试@example.com'
      },
      
      // 密码边界值
      passwords: {
        empty: '',
        minLength: '12345',
        maxLength: 'a'.repeat(128),
        onlyNumbers: '123456789',
        onlyLetters: 'abcdefgh',
        specialChars: '!@#$%^&*()',
        unicode: '密码测试'
      }
    };
  }

  // ==================== 性能测试数据工厂 ====================

  /**
   * 生成性能测试数据
   */
  static createPerformanceTestData(): PerformanceTestData {
    return {
      // 大量用户数据
      largeUserSet: this.createUsers(1000),
      
      // 大量搜索结果
      largeSearchResults: this.createSearchResults(1000),
      
      // 大量通知
      largeNotifications: this.createNotifications(500),
      
      // 压力测试数据
      stressTestData: {
        concurrentUsers: 100,
        requestsPerSecond: 50,
        testDuration: 300, // 5分钟
        rampUpTime: 60 // 1分钟
      }
    };
  }

  // ==================== 随机数据工厂 ====================

  /**
   * 生成随机数组
   */
  static createArray<T>(generator: () => T, count: number): T[] {
    return Array.from({ length: count }, generator);
  }

  /**
   * 生成随机对象
   */
  static createObject<T>(generator: () => T, count: number): Record<string, T> {
    const obj: Record<string, T> = {};
    for (let i = 0; i < count; i++) {
      obj[`key${i}`] = generator();
    }
    return obj;
  }

  /**
   * 从数组中随机选择
   */
  static pickRandom<T>(array: T[]): T {
    return faker.helpers.arrayElement(array);
  }

  /**
   * 从数组中随机选择多个
   */
  static pickRandomMultiple<T>(array: T[], count: number): T[] {
    return faker.helpers.arrayElements(array, count);
  }
}

// ==================== 数据类型定义 ====================

export interface UserData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  bio?: string;
}

export interface LoginFormData {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface RegistrationFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  agreeToTerms: boolean;
}

export interface PasswordChangeFormData {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface SearchQuery {
  query: string;
  category: string;
  filters: {
    dateRange: string;
    sortBy: string;
  };
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  url: string;
  score: number;
}

export interface NotificationData {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

export interface FileData {
  name: string;
  size: number;
  type: string;
  path: string;
}

export interface AddressData {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface BoundaryTestData {
  strings: Record<string, string>;
  numbers: Record<string, number>;
  emails: Record<string, string>;
  passwords: Record<string, string>;
}

export interface PerformanceTestData {
  largeUserSet: UserData[];
  largeSearchResults: SearchResult[];
  largeNotifications: NotificationData[];
  stressTestData: {
    concurrentUsers: number;
    requestsPerSecond: number;
    testDuration: number;
    rampUpTime: number;
  };
}
