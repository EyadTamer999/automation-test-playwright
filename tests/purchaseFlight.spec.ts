import { test, expect } from '@playwright/test';
import { purchaseEndToEnd } from '../utils/FlightPurchasePageHelper';

/**
 * Test suite for Flight Purchase End-to-End scenarios
 */
test.describe('Flight Purchase End-to-End', () => {
  /**
   * Test Case 1: Boston, Berlin, 2
   */
  test('Flight Purchase - Boston to Berlin, Flight 2', async ({ page }) => {
    await purchaseEndToEnd(page, 'Boston', 'Berlin', 2);
  });

  /**
   * Test Case 2: No inputs (all parameters random)
   */
  test('Flight Purchase - All parameters random', async ({ page }) => {
    await purchaseEndToEnd(page);
  });

  /**
   * Test Case 3: Boston, Boston, 1
   * This should fail validation since departure and destination cannot be the same
   */
  test('Flight Purchase - Boston to Boston (should fail validation)', async ({ page }) => {
    await expect(async () => {
      await purchaseEndToEnd(page, 'Boston', 'Boston', 1);
    }).rejects.toThrow();
  });

  /**
   * Test Case 4: Paris, Berlin, 0
   * This should fail validation since flight sequence must be >= 1
   */
  test('Flight Purchase - Paris to Berlin, Flight 0 (should fail validation)', async ({ page }) => {
    await expect(async () => {
      await purchaseEndToEnd(page, 'Paris', 'Berlin', 0);
    }).rejects.toThrow();
  });

  /**
   * Test Case 5: Custom inputs - New York, London, 1
   */
  test('Flight Purchase - New York to London, Flight 1', async ({ page }) => {
    await purchaseEndToEnd(page, 'New York', 'London', 1);
  });
});

