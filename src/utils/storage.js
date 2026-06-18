import { sanitizeString } from './inputSanitizer';

const STORAGE_KEY = 'ecopulse_user_state';

/**
 * Securely loads the application state from local storage.
 * Runs basic data type and sanitization validation to prevent crashes from malformed storage values.
 *
 * @returns {object|null} The parsed user state object, or null if loading fails or key does not exist.
 * @carbon-relevance Retains user's historical activities ledger and earned rewards to maintain tracking continuity across browser sessions.
 */
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    
    // Basic verification of outer wrapper structure
    const state = JSON.parse(raw);
    if (typeof state !== 'object' || state === null) {
      return null;
    }
    
    // Ensure vital sections exist to avoid runtime crashes
    if (!state.activities || !Array.isArray(state.activities)) {
      state.activities = [];
    }
    if (!state.challenges || !Array.isArray(state.challenges)) {
      state.challenges = [];
    }
    if (!state.profile || typeof state.profile !== 'object') {
      state.profile = { name: 'Eco Explorer', target: 400 };
    }
    if (!state.scannedItems || !Array.isArray(state.scannedItems)) {
      state.scannedItems = [];
    }
    
    // Sanitize string elements inside profile name
    state.profile.name = sanitizeString(state.profile.name || 'Eco Explorer');
    
    return state;
  } catch (error) {
    console.error('Failed to parse local storage state secure load:', error);
    return null;
  }
}

/**
 * Securely serializes and writes the user state object into localStorage.
 *
 * @param {object} state - The current carbon application state.
 * @returns {boolean} True if write succeeded, false otherwise.
 * @carbon-relevance Persists logged travel, diet, and utility emission records securely so user progress is saved.
 */
export function saveState(state) {
  try {
    if (typeof state !== 'object' || state === null) {
      return false;
    }
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
    return false;
  }
}

/**
 * Completely purges local user footprint history from storage.
 * Used during reset actions.
 *
 * @carbon-relevance Reset trigger allowing users to clear previous footprints and start a new carbon tracking cycle.
 */
export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear storage:', error);
  }
}
