import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for BlazeDemo Flight Purchase Page
 */
export class FlightPurchasePage extends BasePage {
  // Locators

  // input fields - select using id
  private readonly nameInput = () => this.page.locator('#inputName');
  private readonly addressInput = () => this.page.locator('#address');
  private readonly cityInput = () => this.page.locator('#city');
  private readonly stateInput = () => this.page.locator('#state');
  private readonly zipCodeInput = () => this.page.locator('#zipCode');
  private readonly cardTypeSelect = () => this.page.locator('#cardType'); // select element
  private readonly creditCardNumberInput = () => this.page.locator('#creditCardNumber');
  private readonly creditCardMonthInput = () => this.page.locator('#creditCardMonth');
  private readonly creditCardYearInput = () => this.page.locator('#creditCardYear');
  private readonly nameOnCardInput = () => this.page.locator('#nameOnCard');

  // submit button
  private readonly purchaseFlightButton = () => this.page.locator('xpath=/html/body/div[2]/form/div[11]/div/input');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify that we are on the flight purchase page
   */
  async verifyOnFlightPurchasePage(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.purchaseFlightButton().waitFor({ state: 'visible' });
  }
  

  /**
   * Click the purchase flight button
   */
  async clickPurchaseFlightButton(): Promise<void> {
    await this.purchaseFlightButton().click();
  }

  /**
   * Fill the purchase form with user data
   * @param userData - Object containing user information for the purchase form
   */
  async fillPurchaseForm(userData: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    cardType: string;
    creditCardNumber: string;
    creditCardMonth: string;
    creditCardYear: string;
    nameOnCard: string;
  }): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    
    await this.nameInput().fill(userData.name);
    await this.addressInput().fill(userData.address);
    await this.cityInput().fill(userData.city);
    await this.stateInput().fill(userData.state);
    await this.zipCodeInput().fill(userData.zipCode);
    await this.cardTypeSelect().selectOption(userData.cardType);
    await this.creditCardNumberInput().fill(userData.creditCardNumber);
    await this.creditCardMonthInput().fill(userData.creditCardMonth);
    await this.creditCardYearInput().fill(userData.creditCardYear);
    await this.nameOnCardInput().fill(userData.nameOnCard);
  }
}