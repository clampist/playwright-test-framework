import { test, expect } from '../fixtures/dsl.fixture';
import { getAadvid } from '../config';

/**
 * TTAM DSL Example Test
 * Demonstrates how to use the TTAM Domain Specific Language for readable tests
 * Now uses CDP fixtures for consistent debugging experience
 */
test.describe('TTAM DSL Examples', () => {
  
  test('should create campaign using DSL', async ({ ttamDSL }) => {
    const aadvid = getAadvid();

    // High-level, business-oriented test using DSL
    // CDP connection is handled automatically by the fixture
    await ttamDSL.completeCampaignWorkflow(
      '5000', // Daily budget
      aadvid // AADVID from TTAM environment
    );

    // The test is now very readable and business-focused
    // Non-technical stakeholders can understand what's being tested
    // Plus it automatically uses CDP for debugging!
  });

});
