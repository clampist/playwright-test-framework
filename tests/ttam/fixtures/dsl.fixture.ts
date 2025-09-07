import { test as base, Page } from '@playwright/test';
import { TTAMDSL } from '../dsl/TTAMDSL';
import { test as cdpTest } from './cdp.fixture';

// Define the types for our DSL fixtures
type DSLFixtures = {
  ttamDSL: TTAMDSL;
};

// Extend the CDP test with DSL fixtures
export const test = cdpTest.extend<DSLFixtures>({
  // TTAM DSL fixture
  ttamDSL: async ({ cdpPage }, use) => {
    const ttamDSL = new TTAMDSL(cdpPage);
    await use(ttamDSL);
  },
});

export { expect } from '@playwright/test';
