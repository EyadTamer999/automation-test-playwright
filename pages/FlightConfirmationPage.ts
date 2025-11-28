import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for BlazeDemo Flight Purchase Page
 */
export class FlightConfirmationPage extends BasePage {
  // Locators
  private readonly confirmationHeading = () => this.page.locator('xpath=/html/body/div[2]/div/h1');
  private readonly status = () => this.page.locator('xpath=/html/body/div[2]/div/table/tbody/tr[2]/td[2]');
  private readonly amount = () => this.page.locator('xpath=/html/body/div[2]/div/table/tbody/tr[3]/td[2]');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify that we are on the flight confirmation page
   */
  async verifyOnFlightConfirmationPage(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.confirmationHeading().waitFor({ state: 'visible' });
  }

  /**
   * Get the status from the flight confirmation page
   */
  async getStatus(): Promise<string> {
    await this.page.waitForLoadState('domcontentloaded');
    return await this.status().textContent() ?? '';
  }

  /**
   * Get the amount from the flight confirmation page
   */
  async getAmount(): Promise<string> {
    await this.page.waitForLoadState('domcontentloaded');
    return await this.amount().textContent() ?? '';
  }
}