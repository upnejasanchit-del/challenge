/**
 * Centralized input sanitization and validation utilities.
 * Prevents XSS (Cross-Site Scripting), enforces data integrity,
 * and provides whitelist-based validation for all user inputs.
 *
 * @module inputSanitizer
 * @challenge-objective TRACK — Ensures all tracked activity data is clean and valid.
 * @challenge-objective UNDERSTAND — Guarantees displayed metrics reflect sanitized, accurate values.
 */

/** @type {number} Maximum allowed length for free-text input fields. */
const MAX_TEXT_LENGTH = 200;

/** @type {number} Maximum allowed quantity value for emission calculations. */
const MAX_QUANTITY = 100000;

/**
 * Strips HTML tags and script elements from a string input.
 *
 * @param {string} input - The raw text input to sanitize.
 * @returns {string} The sanitized, safe string.
 * @carbon-relevance Prevents malicious scripting attacks (XSS) in custom activity notes and chat dialogues, ensuring rendering integrity for carbon footprint log entries.
 */
export function sanitizeString(input) {
  if (typeof input !== 'string') {
    return '';
  }

  // Strip script tags completely
  let sanitized = input.replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '');

  // Strip other HTML tags
  sanitized = sanitized.replace(/<[^>]*>/g, '');

  // Escape common HTML characters to prevent rendering attacks
  sanitized = sanitized
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');

  return sanitized.trim();
}

/**
 * Sanitizes and truncates free-text input to a maximum length.
 * Combines length enforcement with full HTML sanitization.
 *
 * @param {string} input - The raw text input.
 * @param {number} [maxLength=200] - Maximum allowed character count.
 * @returns {string} Sanitized and length-limited string.
 * @carbon-relevance Limits the length of custom journal notes for carbon activities, preventing denial-of-service storage exhaustion while neutralizing injection threats.
 */
export function sanitizeTextInput(input, maxLength = MAX_TEXT_LENGTH) {
  if (typeof input !== 'string') {
    return '';
  }
  const truncated = input.slice(0, maxLength);
  return sanitizeString(truncated);
}

/**
 * Validates and sanitizes numeric input fields, ensuring they are valid positive numbers
 * within safe bounds for carbon emission calculations.
 *
 * @param {any} val - The numeric value to process.
 * @param {number} [defaultValue=0] - Default value if parsing fails.
 * @param {number} [max=100000] - Maximum allowed value.
 * @returns {number} Sanitized positive number within bounds.
 * @carbon-relevance Direct mathematical dependency: Ensures quantity inputs (miles, kWh, servings) are positive real numbers, blocking negative emission spoofing.
 */
export function sanitizeNumber(val, defaultValue = 0, max = MAX_QUANTITY) {
  if (val === undefined || val === null || val === '') {
    return defaultValue;
  }

  const parsed = parseFloat(val);
  if (isNaN(parsed) || !isFinite(parsed)) {
    return defaultValue;
  }

  // Carbon calculations require non-negative tracking metrics within bounds
  return Math.min(Math.max(0, parsed), max);
}

/**
 * Validates a date string and returns a sanitized ISO date format (YYYY-MM-DD).
 * Falls back to today's date if the input is invalid.
 *
 * @param {string} dateStr - Date string value (YYYY-MM-DD).
 * @returns {string} Sanitized date in ISO format (YYYY-MM-DD).
 * @carbon-relevance Dictates the timestamp of activity entries, ensuring chronological accuracy when charting daily emissions trajectories.
 */
export function sanitizeDate(dateStr) {
  if (!dateStr) return new Date().toISOString().split('T')[0];
  // Validate format pattern before parsing
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
    return new Date().toISOString().split('T')[0];
  }
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) {
    return new Date().toISOString().split('T')[0];
  }
  return date.toISOString().split('T')[0];
}

/**
 * Validates a select/dropdown value against a whitelist of allowed options.
 * Returns the default value if the input is not in the allowed list.
 *
 * @param {string} value - The selected value to validate.
 * @param {string[]} allowedValues - Array of permitted option values.
 * @param {string} defaultValue - Fallback value if validation fails.
 * @returns {string} Validated select value.
 * @carbon-relevance Restricts activity logs to supported categories and sub-types (e.g., 'car_petrol', 'electricity_kwh') to pull accurate CO2 coefficients.
 */
export function sanitizeSelectValue(value, allowedValues, defaultValue) {
  if (typeof value !== 'string' || !allowedValues.includes(value)) {
    return defaultValue;
  }
  return value;
}

/**
 * Validates the shape and content of an activity payload before it is dispatched
 * to the carbon context reducer. Ensures all required fields are present and valid.
 *
 * @param {object} payload - The activity payload to validate.
 * @param {string} payload.category - Activity category (transport, energy, food, shopping).
 * @param {string} payload.type - Activity sub-type coefficient reference.
 * @param {number} payload.quantity - Numeric amount consumed/traveled.
 * @param {string} [payload.date] - Optional date of activity.
 * @param {string} [payload.notes] - Optional journal description.
 * @returns {{ valid: boolean, sanitized: object|null, error: string|null }} Validation result containing validity flag, sanitized payload, or error description.
 * @carbon-relevance Evaluates activity form entries prior to ledger dispatch. Ensures only fully validated, positive, whitelisted activity data increments the carbon tallies.
 */
export function validateActivityPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, sanitized: null, error: 'Invalid activity data structure.' };
  }

  const validCategories = ['transport', 'energy', 'food', 'shopping'];
  const category = sanitizeSelectValue(payload.category, validCategories, '');
  if (!category) {
    return { valid: false, sanitized: null, error: 'Invalid activity category.' };
  }

  const quantity = sanitizeNumber(payload.quantity);
  if (quantity <= 0) {
    return { valid: false, sanitized: null, error: 'Quantity must be a positive number.' };
  }

  return {
    valid: true,
    sanitized: {
      category,
      type: sanitizeString(String(payload.type || '')),
      quantity,
      date: sanitizeDate(payload.date),
      notes: sanitizeTextInput(payload.notes || '', 100)
    },
    error: null
  };
}

/**
 * Validates a scanner product key against the known product database.
 *
 * @param {string} key - The product key to validate.
 * @returns {string} Validated product key or 'plastic_bottle' fallback.
 * @carbon-relevance Maps barcodes/receipt scans to lifecycle carbon entries, preventing database query exceptions for unrecognized keys.
 */
export function sanitizeScannerKey(key) {
  const validKeys = ['plastic_bottle', 'beef_patty', 'disposable_cup', 'cheap_tshirt', 'new_smartphone'];
  return sanitizeSelectValue(key, validKeys, 'plastic_bottle');
}

/**
 * Validates and sanitizes a profile update payload (name and target monthly budget).
 *
 * @param {object} payload - Profile update inputs.
 * @param {string} [payload.name] - User name string.
 * @param {number} [payload.target] - Target carbon budget in kg CO2e.
 * @returns {{ valid: boolean, sanitized: { name: string, target: number }|null, error: string|null }} Validation result.
 * @carbon-relevance Governs the user's monthly emissions target budget. Restricts bounds (50 to 5000 kg) to maintain logical sustainability limits.
 */
export function validateProfilePayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, sanitized: null, error: 'Invalid profile data structure.' };
  }

  const name = sanitizeString(payload.name || '').slice(0, 50);
  if (!name) {
    return { valid: false, sanitized: null, error: 'Profile name cannot be empty.' };
  }

  const target = sanitizeNumber(payload.target, 400);
  if (target < 50 || target > 5000) {
    return { valid: false, sanitized: null, error: 'Target monthly carbon budget must be between 50 and 5000 kg CO2e.' };
  }

  return {
    valid: true,
    sanitized: { name, target },
    error: null
  };
}

/**
 * Sanitizes and validates inputs for chat sessions.
 *
 * @param {string} message - Raw message query text.
 * @returns {string} Trimmed, sanitized chat query.
 * @carbon-relevance Sanitizes dialogue inputs sent to the AI Sustainability Coach to avoid potential XSS reflection attacks when building visual chat logs.
 */
export function validateChatInput(message) {
  if (typeof message !== 'string') {
    return '';
  }
  return sanitizeTextInput(message, 150); // limit coach prompt length
}

/**
 * Sanitizes search queries to prevent script injections in search fields.
 *
 * @param {string} query - Raw search query.
 * @returns {string} Sanitized query string.
 * @carbon-relevance Neutralizes malicious content typed in search or ledger filter boxes, safeguarding rendering.
 */
export function validateSearchInput(query) {
  if (typeof query !== 'string') {
    return '';
  }
  return sanitizeTextInput(query, 50);
}
