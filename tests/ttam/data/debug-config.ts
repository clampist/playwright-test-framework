// TTAM Debug Configuration
// Contains debugging and development related configurations

import { isTTAMDebugEnabled, isTTAMVerboseLoggingEnabled, isTTAMScreenshotEnabled, isTTAMVideoEnabled } from '../config/env';

/**
 * Debug URLs and Configuration
 * Used for debugging and development purposes
 */
export function getDebugConfig() {
  return {
    // Chrome DevTools Protocol URLs
    cdp: {
      local: 'http://127.0.0.1:9222',
      remote: 'http://localhost:9222',
    },
    
    // Debug ports
    ports: {
      debug: 9222,
      devtools: 9223,
      inspector: 9224,
    },
    
    // Debug flags
    flags: {
      enableDebug: isTTAMDebugEnabled(),
      enableVerboseLogging: isTTAMVerboseLoggingEnabled(),
      enableScreenshot: isTTAMScreenshotEnabled(),
      enableVideo: isTTAMVideoEnabled(),
    },
    
    // Debug paths
    paths: {
      screenshots: 'test-results/ttam/screenshots',
      videos: 'test-results/ttam/videos',
      traces: 'test-results/ttam/traces',
      logs: 'test-results/ttam/logs',
    },
  };
}

// Cache the debug configuration
const debugConfig = getDebugConfig();

/**
 * Debug Configuration Type Definition
 */
export interface DebugConfig {
  cdp: {
    local: string;
    remote: string;
  };
  ports: {
    debug: number;
    devtools: number;
    inspector: number;
  };
  flags: {
    enableDebug: boolean;
    enableVerboseLogging: boolean;
    enableScreenshot: boolean;
    enableVideo: boolean;
  };
  paths: {
    screenshots: string;
    videos: string;
    traces: string;
    logs: string;
  };
}

/**
 * Get debug configuration (cached)
 */
export function getCachedDebugConfig(): DebugConfig {
  return debugConfig;
}

/**
 * Check if debug mode is enabled
 */
export function isDebugEnabled(): boolean {
  return getCachedDebugConfig().flags.enableDebug;
}

/**
 * Check if verbose logging is enabled
 */
export function isVerboseLoggingEnabled(): boolean {
  return getCachedDebugConfig().flags.enableVerboseLogging;
}

/**
 * Get CDP URL for debugging
 */
export function getCdpUrl(local: boolean = true): string {
  const config = getCachedDebugConfig();
  return local ? config.cdp.local : config.cdp.remote;
}

/**
 * Get debug output path
 */
export function getDebugPath(type: 'screenshots' | 'videos' | 'traces' | 'logs'): string {
  return getCachedDebugConfig().paths[type];
}
