// Team-specific configuration exports
// Export all configuration modules

export * from './environment';
export * from './test-config';

// Team configuration manager
export class TeamConfigManager {
  private static instance: TeamConfigManager;
  private environment: any;
  private testConfig: any;

  private constructor() {
    // Private constructor to ensure singleton pattern
  }

  public static getInstance(): TeamConfigManager {
    if (!TeamConfigManager.instance) {
      TeamConfigManager.instance = new TeamConfigManager();
    }
    return TeamConfigManager.instance;
  }

  // Initialize configuration
  public initialize() {
    const { getCurrentEnvironment } = require('./environment');
    const { getTestConfig } = require('./test-config');
    
    this.environment = getCurrentEnvironment();
    this.testConfig = getTestConfig();
  }

  // Get team-specific configuration
  public getTeamConfig() {
    return {
      environment: this.environment,
      testConfig: this.testConfig
    };
  }

  // Get base URL for team
  public getBaseURL(): string {
    return this.environment?.baseURL || 'http://localhost:3000';
  }

  // Get API URL for team
  public getApiURL(): string {
    return this.environment?.apiURL || 'http://localhost:3001';
  }

  // Get team-specific timeout
  public getTimeout(): number {
    return this.environment?.timeout || 30000;
  }
}

// Export team configuration manager instance
export const teamConfigManager = TeamConfigManager.getInstance();
