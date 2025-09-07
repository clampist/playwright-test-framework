import { faker } from '@faker-js/faker';

/**
 * Test Data Factory - Generic Data Generation Tool
 * Provides dynamic test data generation capabilities, contains no business logic
 */
export class TestDataFactory {
  
  // ==================== Basic Data Factory ====================

  /**
   * Generate random string
   */
  static createString(length: number = 10, pattern?: string): string {
    if (pattern) {
      return faker.helpers.fromRegExp(pattern);
    }
    return faker.string.alphanumeric(length);
  }

  /**
   * Generate random number
   */
  static createNumber(min: number = 1, max: number = 100): number {
    return faker.number.int({ min, max });
  }

  /**
   * Generate random boolean
   */
  static createBoolean(): boolean {
    return faker.datatype.boolean();
  }

  /**
   * Generate random date
   */
  static createDate(startDate?: Date, endDate?: Date): Date {
    return faker.date.between({ from: startDate || '2020-01-01', to: endDate || new Date() });
  }

  /**
   * Generate random email
   */
  static createEmail(domain?: string): string {
    if (domain) {
      return faker.internet.email({ provider: domain });
    }
    return faker.internet.email();
  }

  /**
   * Generate random URL
   */
  static createUrl(): string {
    return faker.internet.url();
  }

  /**
   * Generate random phone number
   */
  static createPhoneNumber(): string {
    return faker.phone.number();
  }

  /**
   * Generate random name
   */
  static createName(): string {
    return faker.person.fullName();
  }

  /**
   * Generate random username
   */
  static createUsername(): string {
    return faker.internet.userName();
  }

  /**
   * Generate random password
   */
  static createPassword(length: number = 12): string {
    return faker.internet.password({ length });
  }

  // ==================== User Data Factory ====================

  /**
   * Generate user data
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
   * Generate admin user data
   */
  static createAdminUser(overrides: Partial<UserData> = {}): UserData {
    return this.createUser({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'System',
      ...overrides
    });
  }

  /**
   * Generate test user data
   */
  static createTestUser(overrides: Partial<UserData> = {}): UserData {
    return this.createUser({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      firstName: 'Test',
      lastName: 'User',
      ...overrides
    });
  }

  /**
   * Generate multiple user data
   */
  static createUsers(count: number, overrides: Partial<UserData> = {}): UserData[] {
    return Array.from({ length: count }, () => this.createUser(overrides));
  }

  // ==================== Form Data Factory ====================

  /**
   * Generate login form data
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
   * Generate registration form data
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
   * Generate password change form data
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

  // ==================== Search Data Factory ====================

  /**
   * Generate search query data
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
   * Generate search results data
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

  // ==================== Notification Data Factory ====================

  /**
   * Generate notification data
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
   * Generate multiple notification data
   */
  static createNotifications(count: number, overrides: Partial<NotificationData> = {}): NotificationData[] {
    return Array.from({ length: count }, () => this.createNotification(overrides));
  }

  // ==================== File Data Factory ====================

  /**
   * Generate file data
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
   * Generate image file data
   */
  static createImageFileData(overrides: Partial<FileData> = {}): FileData {
    return this.createFileData({
      type: faker.helpers.arrayElement(['image/jpeg', 'image/png', 'image/gif']),
      ...overrides
    });
  }

  // ==================== Address Data Factory ====================

  /**
   * Generate address data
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

  // ==================== Boundary Value Data Factory ====================

  /**
   * Generate boundary value test data
   */
  static createBoundaryTestData(): BoundaryTestData {
    return {
      // String boundary values
      strings: {
        empty: '',
        minLength: 'a',
        maxLength: 'a'.repeat(1000),
        specialChars: '!@#$%^&*()_+-=[]{}|;:,.<>?',
        unicode: 'Test text 🎉🚀',
        numbers: '123456789'
      },
      
      // Number boundary values
      numbers: {
        zero: 0,
        negative: -1,
        maxSafeInteger: Number.MAX_SAFE_INTEGER,
        minSafeInteger: Number.MIN_SAFE_INTEGER,
        infinity: Infinity,
        negativeInfinity: -Infinity,
        nan: NaN
      },
      
      // Email boundary values
      emails: {
        empty: '',
        invalid: 'invalid-email',
        withoutAt: 'testexample.com',
        withoutDomain: 'test@',
        longDomain: `test@${'a'.repeat(100)}.com`,
        unicode: 'test@example.com'
      },
      
      // Password boundary values
      passwords: {
        empty: '',
        minLength: '12345',
        maxLength: 'a'.repeat(128),
        onlyNumbers: '123456789',
        onlyLetters: 'abcdefgh',
        specialChars: '!@#$%^&*()',
        unicode: 'password test'
      }
    };
  }

  // ==================== Performance Test Data Factory ====================

  /**
   * Generate performance test data
   */
  static createPerformanceTestData(): PerformanceTestData {
    return {
      // Large user dataset
      largeUserSet: this.createUsers(1000),
      
      // Large search results
      largeSearchResults: this.createSearchResults(1000),
      
      // Large notifications
      largeNotifications: this.createNotifications(500),
      
      // Stress test data
      stressTestData: {
        concurrentUsers: 100,
        requestsPerSecond: 50,
        testDuration: 300, // 5 minutes
        rampUpTime: 60 // 1 minute
      }
    };
  }

  // ==================== Random Data Factory ====================

  /**
   * Generate random array
   */
  static createArray<T>(generator: () => T, count: number): T[] {
    return Array.from({ length: count }, generator);
  }

  /**
   * Generate random object
   */
  static createObject<T>(generator: () => T, count: number): Record<string, T> {
    const obj: Record<string, T> = {};
    for (let i = 0; i < count; i++) {
      obj[`key${i}`] = generator();
    }
    return obj;
  }

  /**
   * Pick random item from array
   */
  static pickRandom<T>(array: T[]): T {
    return faker.helpers.arrayElement(array);
  }

  /**
   * Pick multiple random items from array
   */
  static pickRandomMultiple<T>(array: T[], count: number): T[] {
    return faker.helpers.arrayElements(array, count);
  }
}

// ==================== Data Type Definitions ====================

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
