import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for BlazeDemo Flight Reserve Page
 */
export class FlightReservePage extends BasePage {
  // Locators
  private readonly flightReservePageTable = () => this.page.locator('xpath=/html/body/div[2]/table');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify that we are on the flight reserve page
   */
  async verifyOnFlightReservePage(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.flightReservePageTable().waitFor({ state: 'visible' });
  }

  /**
   * Get the flight reserve page table locator (for assertions in tests)
   */
  getFlightReservePageTable() {
    return this.flightReservePageTable();
  }

  /**
   * Get the count of available flights
   */
  async getFlightCount(): Promise<number> {
    await this.page.waitForLoadState('domcontentloaded');
    // Count the number of flight rows (excluding header row)
    // Each flight row has a "Choose This Flight" button
    const flightButtons = this.page.locator('input[type="submit"][value="Choose This Flight"]');
    return await flightButtons.count();
  }

  /**
   * Select a flight by sequence number (1-based index)
   * @param sequence - Flight sequence number (1 = first flight, 2 = second flight, etc.)
   */
  async selectFlightBySequence(sequence: number): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    const flightButtons = this.page.locator('input[type="submit"][value="Choose This Flight"]');
    const count = await flightButtons.count();
    
    if (sequence < 1 || sequence > count) {
      throw new Error(`Invalid flight sequence: ${sequence}. Available flights: ${count}`);
    }
    
    // Select the flight button at the specified index (0-based)
    await flightButtons.nth(sequence - 1).click();
  }
}

