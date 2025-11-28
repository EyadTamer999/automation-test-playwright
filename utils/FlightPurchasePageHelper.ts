import { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FlightReservePage } from '../pages/FlightReservePage';
import { FlightPurchasePage } from '../pages/FlightPurchasePage';
import { FlightConfirmationPage } from '../pages/FlightConfirmationPage';

/**
 * Dynamic city arrays - will be populated from the dropdowns
 */
let availableDepartureCities: string[] = [];
let availableDestinationCities: string[] = [];

/**
 * Card types available on BlazeDemo
 */
const CARD_TYPES = ['American Express', 'Visa', 'Diner\'s Club'];

/**
 * Generate random integer between min and max (inclusive)
 */
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate random string of given length
 */
function randomString(length: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate random number string of given length
 */
function randomNumberString(length: number): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10).toString();
  }
  return result;
}

/**
 * Get random departure city from available departure cities
 */
function getRandomDepartureCity(): string {
  if (availableDepartureCities.length === 0) {
    throw new Error('Departure cities not loaded. Call loadAvailableCities() first.');
  }
  return availableDepartureCities[Math.floor(Math.random() * availableDepartureCities.length)];
}

/**
 * Get random destination city from available destination cities
 */
function getRandomDestinationCity(): string {
  if (availableDestinationCities.length === 0) {
    throw new Error('Destination cities not loaded. Call loadAvailableCities() first.');
  }
  return availableDestinationCities[Math.floor(Math.random() * availableDestinationCities.length)];
}

/**
 * Generate random user data for flight purchase
 */
export function generateRandomUserData() {
  const currentYear = new Date().getFullYear();
  const month = String(randomInt(1, 12)).padStart(2, '0');
  const year = String(randomInt(currentYear, currentYear + 5));
  
  // For user data city, use any available city (prefer departure cities)
  const userCity = availableDepartureCities.length > 0 
    ? availableDepartureCities[Math.floor(Math.random() * availableDepartureCities.length)]
    : 'New York'; // Fallback

  return {
    name: `${randomString(8)} ${randomString(10)}`,
    address: `${randomInt(100, 9999)} ${randomString(10)} Street`,
    city: userCity,
    state: randomString(2).toUpperCase(),
    zipCode: randomNumberString(5),
    cardType: CARD_TYPES[Math.floor(Math.random() * CARD_TYPES.length)],
    creditCardNumber: randomNumberString(16),
    creditCardMonth: month,
    creditCardYear: year,
    nameOnCard: `${randomString(8)} ${randomString(10)}`,
  };
}

/**
 * Get all available departure cities
 */
export function getAvailableDepartureCities(): string[] {
  return [...availableDepartureCities];
}

/**
 * Get all available destination cities
 */
export function getAvailableDestinationCities(): string[] {
  return [...availableDestinationCities];
}

/**
 * Validate departure city input
 */
function validateDepartureCity(city: string): void {
  if (!city || typeof city !== 'string' || city.trim() === '') {
    throw new Error('Departure city cannot be empty');
  }
  if (availableDepartureCities.length === 0) {
    throw new Error('Departure cities not loaded. Call loadAvailableCities() first.');
  }
  if (!availableDepartureCities.includes(city)) {
    throw new Error(
      `Invalid departure city: "${city}". Available departure cities: ${availableDepartureCities.join(', ')}`
    );
  }
}

/**
 * Validate destination city input
 */
function validateDestinationCity(city: string): void {
  if (!city || typeof city !== 'string' || city.trim() === '') {
    throw new Error('Destination city cannot be empty');
  }
  if (availableDestinationCities.length === 0) {
    throw new Error('Destination cities not loaded. Call loadAvailableCities() first.');
  }
  if (!availableDestinationCities.includes(city)) {
    throw new Error(
      `Invalid destination city: "${city}". Available destination cities: ${availableDestinationCities.join(', ')}`
    );
  }
}

/**
 * Validate flight sequence number
 */
export function validateFlightSequence(sequence: number | undefined, availableFlights: number): number {
  if (sequence === undefined) {
    return randomInt(1, availableFlights);
  }
  
  if (!Number.isInteger(sequence) || sequence < 1) {
    throw new Error(`Invalid flight sequence: ${sequence}. Must be a positive integer.`);
  }
  
  if (sequence > availableFlights) {
    throw new Error(
      `Invalid flight sequence: ${sequence}. Only ${availableFlights} flight(s) available.`
    );
  }
  
  return sequence;
}

/**
 * Extract price from amount string (e.g., "$234.56" -> 234.56)
 */
export function extractPrice(amountString: string): number {
  const match = amountString.match(/\$?([\d,]+\.?\d*)/);
  if (!match) {
    throw new Error(`Unable to extract price from: "${amountString}"`);
  }
  return parseFloat(match[1].replace(/,/g, ''));
}

/**
 * End-to-end flight purchase function
 * 
 * @param deptCity - Departure city (optional, random if not provided)
 * @param desCity - Destination city (optional, random if not provided)
 * @param flightSeq - Preferred flight number (optional, random if not provided)
 * @param page - Playwright Page object
 * 
 * @throws Error if validation fails or invalid inputs are provided
 */
export async function purchaseEndToEnd(
  page: Page,
  deptCity?: string,
  desCity?: string,
  flightSeq?: number
): Promise<void> {
  console.log('=== Starting Flight Purchase End-to-End Test ===');
  
  // Initialize page objects
  const homePage = new HomePage(page);
  const flightReservePage = new FlightReservePage(page);
  const flightPurchasePage = new FlightPurchasePage(page);
  const flightConfirmationPage = new FlightConfirmationPage(page);

  // Step 1: Navigate to home page
  console.log('Step 1: Navigating to home page...');
  await homePage.navigate();
  await homePage.verifyOnHomePage();

  // Step 1.5: Load available cities from dropdowns
  console.log('Step 1.5: Loading available cities from dropdowns...');
  availableDepartureCities = await homePage.getAvailableDepartureCities();
  availableDestinationCities = await homePage.getAvailableDestinationCities();
  console.log(`Found ${availableDepartureCities.length} departure cities: ${availableDepartureCities.join(', ')}`);
  console.log(`Found ${availableDestinationCities.length} destination cities: ${availableDestinationCities.join(', ')}`);

  if (availableDepartureCities.length === 0) {
    throw new Error('No departure cities found in dropdown');
  }
  if (availableDestinationCities.length === 0) {
    throw new Error('No destination cities found in dropdown');
  }

  // Step 2: Select cities (with validation and randomization)
  let departureCity: string;
  let destinationCity: string;

  if (deptCity !== undefined && deptCity !== null && deptCity.trim() !== '') {
    validateDepartureCity(deptCity.trim());
    departureCity = deptCity.trim();
    console.log(`Using provided departure city: ${departureCity}`);
  } else {
    departureCity = getRandomDepartureCity();
    console.log(`Using random departure city: ${departureCity}`);
  }

  if (desCity !== undefined && desCity !== null && desCity.trim() !== '') {
    validateDestinationCity(desCity.trim());
    destinationCity = desCity.trim();
    console.log(`Using provided destination city: ${destinationCity}`);
  } else {
    // Ensure random destination is different from departure
    let attempts = 0;
    do {
      destinationCity = getRandomDestinationCity();
      attempts++;
      if (attempts > 100) {
        throw new Error('Unable to generate different destination city after 100 attempts');
      }
    } while (destinationCity === departureCity);
    console.log(`Using random destination city: ${destinationCity}`);
  }

  // Validate that departure and destination are different (final check)
  if (departureCity === destinationCity) {
    throw new Error(
      `Departure city and destination city cannot be the same: "${departureCity}"`
    );
  }

  // Step 3: Select cities and find flights
  console.log(`Step 2: Selecting cities (${departureCity} -> ${destinationCity})...`);
  await homePage.selectDepartureCity(departureCity);
  await homePage.selectDestinationCity(destinationCity);
  await homePage.clickFindFlights();

  // Step 4: Wait for flight reserve page and get available flights
  console.log('Step 3: Loading flight reserve page...');
  await flightReservePage.verifyOnFlightReservePage();
  const availableFlights = await flightReservePage.getFlightCount();
  console.log(`Found ${availableFlights} available flight(s)`);

  if (availableFlights === 0) {
    throw new Error(`No flights available from ${departureCity} to ${destinationCity}`);
  }

  // Step 5: Select flight by sequence
  const selectedFlightSeq = validateFlightSequence(flightSeq, availableFlights);
  console.log(`Step 4: Selecting flight sequence ${selectedFlightSeq}...`);
  await flightReservePage.selectFlightBySequence(selectedFlightSeq);

  // Step 6: Fill in purchase form with random user data
  console.log('Step 5: Filling in purchase form with random user data...');
  await flightPurchasePage.verifyOnFlightPurchasePage();
  const userData = generateRandomUserData();
  console.log(`Generated user data: ${userData.name}, ${userData.city}`);
  await flightPurchasePage.fillPurchaseForm(userData);

  // Step 7: Submit purchase
  console.log('Step 6: Submitting purchase...');
  await flightPurchasePage.clickPurchaseFlightButton();

  // Step 8: Verify on confirmation page and validate results
  console.log('Step 7: Verifying purchase confirmation...');
  await flightConfirmationPage.verifyOnFlightConfirmationPage();

  // Step 9: Validate status
  const status = await flightConfirmationPage.getStatus();
  console.log(`Purchase status: ${status}`);
  
  if (status !== 'PendingCapture') {
    const errorMsg = `Validation failed: Expected status "PendingCapture", but got "${status}"`;
    console.error(`ERROR: ${errorMsg}`);
    throw new Error(errorMsg);
  }

  // Step 10: Validate price
  const amountString = await flightConfirmationPage.getAmount();
  const price = extractPrice(amountString);
  console.log(`Purchase amount: ${amountString} (extracted: $${price.toFixed(2)})`);
  
  if (price <= 100.00) {
    const errorMsg = `Validation failed: Expected price > $100.00, but got $${price.toFixed(2)}`;
    console.error(`ERROR: ${errorMsg}`);
    throw new Error(errorMsg);
  }

  console.log('=== Flight Purchase End-to-End Test Completed Successfully ===');
  console.log(`Summary: ${departureCity} -> ${destinationCity}, Flight #${selectedFlightSeq}, Status: ${status}, Price: $${price.toFixed(2)}`);
}

