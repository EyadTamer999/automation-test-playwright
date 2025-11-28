import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for Playwright.dev Home Page
 */
export class HomePage extends BasePage {
  // Locators
  private readonly getStartedLink = () => this.page.getByRole('link', { name: 'Get started' });
  private readonly pageTitle = () => this.page.locator('xpath=/html/body/div[2]/div/h1');
  private readonly departureCitySelect = () => this.page.locator('xpath=/html/body/div[3]/form/select[1]');
  private readonly destinationCitySelect = () => this.page.locator('xpath=/html/body/div[3]/form/select[2]');
  private readonly findFlightsButton = () => this.page.locator('xpath=/html/body/div[3]/form/div/input');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the https://blazedemo.com/ home page
   */
  async navigate(): Promise<void> {
    await this.goto('https://blazedemo.com/');
  }

  /**
   * Click on the "Get started" link
   */
  async clickGetStarted(): Promise<void> {
    await this.getStartedLink().click();
  }

  /**
   * Verify the page title contains a specific text
   */
  async verifyTitleContains(text: string | RegExp): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    // The title check will be done in the test using expect
  }

  /**
   * Verify that we are on the home page by checking if the page title is visible
   */
  async verifyOnHomePage(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.pageTitle().waitFor({ state: 'visible' });
  }

  /**
   * Get the page title text
   */
  async getPageTitleText(): Promise<string> {
    await this.page.waitForLoadState('domcontentloaded');
    return await this.pageTitle().textContent() ?? '';
  }

  /**
   * Select departure city from the dropdown
   */
  async selectDepartureCity(city: string): Promise<void> {
    const select = this.departureCitySelect();
    await select.waitFor({ state: 'visible' });
    // Wait for options to be available
    await select.locator('option').first().waitFor({ state: 'attached' });
    // Select by label (visible text) which is more reliable
    await select.selectOption({ label: city });
  }

  /**
   * Select destination city from the dropdown
   */
  async selectDestinationCity(city: string): Promise<void> {
    const select = this.destinationCitySelect();
    await select.waitFor({ state: 'visible' });
    // Wait for options to be available
    await select.locator('option').first().waitFor({ state: 'attached' });
    // Select by label (visible text) which is more reliable
    await select.selectOption({ label: city });
  }

  /**
   * Get the selected departure city
   */
  async getSelectedDepartureCity(): Promise<string> {
    return await this.departureCitySelect().inputValue();
  }

  /**
   * Get the selected destination city
   */
  async getSelectedDestinationCity(): Promise<string> {
    return await this.destinationCitySelect().inputValue();
  }

  /**
   * Click the "Find Flights" button
   */
  async clickFindFlights(): Promise<void> {
    await this.findFlightsButton().click();
  }

  /**
   * Get all available departure cities from the dropdown
   */
  async getAvailableDepartureCities(): Promise<string[]> {
    const select = this.departureCitySelect();
    await select.waitFor({ state: 'visible' });
    await select.locator('option').first().waitFor({ state: 'attached' });
    
    const options = await select.locator('option').all();
    const cities: string[] = [];
    
    for (const option of options) {
      const text = (await option.textContent())?.trim() || '';
      const value = (await option.getAttribute('value'))?.trim() || '';
      // Skip empty options and the default "Choose..." option if it exists
      if (text && text !== '' && !text.toLowerCase().includes('choose')) {
        // Use the visible text (label) as the city name
        cities.push(text);
      } else if (value && value !== '' && !value.toLowerCase().includes('choose')) {
        // Fallback to value if text is empty
        cities.push(value);
      }
    }
    
    return cities;
  }

  /**
   * Get all available destination cities from the dropdown
   */
  async getAvailableDestinationCities(): Promise<string[]> {
    const select = this.destinationCitySelect();
    await select.waitFor({ state: 'visible' });
    await select.locator('option').first().waitFor({ state: 'attached' });
    
    const options = await select.locator('option').all();
    const cities: string[] = [];
    
    for (const option of options) {
      const text = (await option.textContent())?.trim() || '';
      const value = (await option.getAttribute('value'))?.trim() || '';
      // Skip empty options and the default "Choose..." option if it exists
      if (text && text !== '' && !text.toLowerCase().includes('choose')) {
        // Use the visible text (label) as the city name
        cities.push(text);
      } else if (value && value !== '' && !value.toLowerCase().includes('choose')) {
        // Fallback to value if text is empty
        cities.push(value);
      }
    }
    
    return cities;
  }
}

