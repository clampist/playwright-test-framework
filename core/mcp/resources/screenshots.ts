import { readdirSync, statSync, readFileSync } from 'fs';
import { join, relative } from 'path';
import { mcpConfig } from '../../../config/mcp-server.config.js';

export const screenshotsResource = {
  uri: 'e2e://screenshots/list',
  name: 'Test Screenshots',
  description: 'List of test failure screenshots',
  mimeType: 'application/json',
};

interface Screenshot {
  name: string;
  path: string;
  relativePath: string;
  size: number;
  createdAt: Date;
}

function findScreenshots(dir: string): Screenshot[] {
  const screenshots: Screenshot[] = [];

  try {
    const items = readdirSync(dir);

    for (const item of items) {
      const fullPath = join(dir, item);
      const stats = statSync(fullPath);

      if (stats.isDirectory()) {
        screenshots.push(...findScreenshots(fullPath));
      } else if (item.match(/\.(png|jpg|jpeg)$/i)) {
        screenshots.push({
          name: item,
          path: fullPath,
          relativePath: relative(mcpConfig.paths.reportsRoot, fullPath),
          size: stats.size,
          createdAt: stats.mtime,
        });
      }
    }
  } catch (error) {
    // Directory might not exist yet
  }

  return screenshots;
}

export async function getScreenshots() {
  try {
    const screenshots = findScreenshots(mcpConfig.playwright.screenshotDir);

    // Sort by creation date (newest first)
    screenshots.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    return {
      contents: [
        {
          uri: screenshotsResource.uri,
          mimeType: screenshotsResource.mimeType,
          text: JSON.stringify(
            {
              total: screenshots.length,
              screenshots: screenshots.map(s => ({
                name: s.name,
                relativePath: s.relativePath,
                size: `${(s.size / 1024).toFixed(2)} KB`,
                createdAt: s.createdAt.toISOString(),
              })),
            },
            null,
            2
          ),
        },
      ],
    };
  } catch (error: any) {
    return {
      contents: [
        {
          uri: screenshotsResource.uri,
          mimeType: screenshotsResource.mimeType,
          text: JSON.stringify(
            {
              error: 'Failed to list screenshots',
              message: error.message,
            },
            null,
            2
          ),
        },
      ],
    };
  }
}

