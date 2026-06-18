import React, { createContext, useReducer, useEffect } from 'react';
import { loadState, saveState } from '../utils/storage';
import { calculateEmissions } from '../utils/emissionsCalculator';
import { 
  sanitizeString, 
  sanitizeNumber, 
  validateActivityPayload, 
  validateProfilePayload 
} from '../utils/inputSanitizer';

/**
 * Global State Context for the EcoPulse Carbon Awareness Platform.
 * This context is the single source of truth that drives all three core objectives:
 * 
 * 1. **UNDERSTAND**: Manages user carbon budgets (target) and category logs to represent
 *    carbon metrics clearly in dashboard views.
 * 2. **TRACK**: Maintains the user's daily activity ledger of transport, energy, food, and shopping 
 *    emissions, persisting data to local storage.
 * 3. **REDUCE**: Houses the state for community challenges and earned badges, incentivizing
 *    carbon footprint mitigation actions.
 */

/**
 * Default starting state for a fresh user profile.
 * Pre-populates baseline activities to give the dashboard visualization context.
 * 
 * @type {object}
 * @property {object} profile - Contains user name and monthly target budget.
 * @property {Array.<object>} activities - Collection of logged carbon activity events.
 * @property {Array.<object>} challenges - Available missions with status tracker.
 * @property {Array.<object>} scannedItems - History logs of AI scanned products.
 * @property {Array.<string>} badges - Achievement rewards earned by user.
 * @property {number} points - Aggregate sustainability points balance.
 * @carbon-relevance Sets the default carbon target to 400kg and initializes historical items to explain categories.
 */
const DEFAULT_STATE = {
  profile: {
    name: 'Eco Explorer',
    target: 400 // target monthly emissions in kg CO2
  },
  activities: [
    { id: '1', category: 'transport', type: 'car_petrol', quantity: 200, emissions: 80.8, date: '2026-06-01', notes: 'Daily commute' },
    { id: '2', category: 'energy', type: 'electricity_kwh', quantity: 350, emissions: 134.75, date: '2026-06-03', notes: 'Monthly utility bill' },
    { id: '3', category: 'food', type: 'beef', quantity: 8, emissions: 36.0, date: '2026-06-05', notes: 'Steak meals' },
    { id: '4', category: 'shopping', type: 'clothing', quantity: 2, emissions: 25.0, date: '2026-06-06', notes: 'Bought denim' },
    { id: '5', category: 'transport', type: 'bus', quantity: 50, emissions: 7.0, date: '2026-06-07', notes: 'Transit to downtown' }
  ],
  challenges: [
    { id: 'car_free_day', name: 'Car-Free Commute', points: 120, category: 'transport', description: 'Log a walk or bicycle ride instead of a car drive.', status: 'available' },
    { id: 'meatless_sunday', name: 'Meatless Day', points: 100, category: 'food', description: 'Avoid beef and poultry for an entire day to reduce methane emissions.', status: 'available' },
    { id: 'unplug_standby', name: 'Standby Killer', points: 60, category: 'energy', description: 'Unplug high-draw electronics (TVs, game consoles) overnight.', status: 'available' },
    { id: 'zero_waste_shop', name: 'Package Free Hero', points: 90, category: 'shopping', description: 'Shop with zero single-use plastics and write a note.', status: 'available' }
  ],
  scannedItems: [],
  badges: ['Eco First Step'],
  points: 150
};

/**
 * Context reference instantiated for downstream state provisioning.
 * 
 * @type {React.Context}
 * @carbon-relevance Global context container to provide carbon states across components.
 */
export const CarbonContext = createContext(null);

/**
 * Global reducer managing platform actions.
 * Enforces strict sanitization and validation prior to making any state adjustments.
 *
 * @param {object} state - Existing application state.
 * @param {object} action - Incoming dispatch instruction.
 * @param {string} action.type - Operation identifier.
 * @param {any} action.payload - Arguments for action.
 * @returns {object} Newly calculated state.
 * @carbon-relevance Centralized gatekeeper: Validates all activities, budget profiles, and badge updates before updating carbon logs.
 */
function carbonReducer(state, action) {
  switch (action.type) {
    case 'ADD_ACTIVITY': {
      const validation = validateActivityPayload(action.payload);
      if (!validation.valid) {
        console.error('Invalid activity payload rejected:', validation.error);
        return state;
      }
      
      const { category, type, quantity, date, notes } = validation.sanitized;
      const emissions = calculateEmissions(category, type, quantity);
      
      const newActivity = {
        id: Date.now().toString(),
        category,
        type,
        quantity,
        emissions,
        date: date || new Date().toISOString().split('T')[0],
        notes
      };
      
      // Check for potential badge unlocks
      const newBadges = [...state.badges];
      if (state.activities.length === 0 && !newBadges.includes('Active Tracker')) {
        newBadges.push('Active Tracker');
      }
      if (newActivity.emissions > 100 && !newBadges.includes('Carbon Aware')) {
        newBadges.push('Carbon Aware');
      }
      
      return {
        ...state,
        activities: [newActivity, ...state.activities],
        badges: newBadges
      };
    }
    
    case 'REMOVE_ACTIVITY': {
      if (typeof action.payload !== 'string') return state;
      const filtered = state.activities.filter(act => act.id !== action.payload);
      return {
        ...state,
        activities: filtered
      };
    }
    
    case 'CLAIM_CHALLENGE': {
      const challengeId = action.payload;
      if (typeof challengeId !== 'string') return state;

      let addedPoints = 0;
      const updatedChallenges = state.challenges.map(chal => {
        if (chal.id === challengeId && chal.status === 'available') {
          addedPoints = chal.points;
          return { ...chal, status: 'completed' };
        }
        return chal;
      });
      
      if (addedPoints === 0) return state; // Avoid duplicate claims
      
      const newBadges = [...state.badges];
      const completedCount = updatedChallenges.filter(c => c.status === 'completed').length;
      if (completedCount >= 1 && !newBadges.includes('Challenger Initiate')) {
        newBadges.push('Challenger Initiate');
      }
      if (completedCount >= 3 && !newBadges.includes('Sustainer Master')) {
        newBadges.push('Sustainer Master');
      }
      
      return {
        ...state,
        challenges: updatedChallenges,
        points: state.points + addedPoints,
        badges: newBadges
      };
    }
    
    case 'ADD_SCANNED_ITEM': {
      if (!action.payload || typeof action.payload !== 'object') return state;

      const { name, carbonScore, sustainabilityScore, emissionsKg } = action.payload;
      const cleanName = sanitizeString(name || 'Unknown Item');
      const cleanScore = sanitizeNumber(carbonScore, 50);
      const cleanSub = sanitizeString(sustainabilityScore || 'C');
      const cleanEmissions = sanitizeNumber(emissionsKg, 0);

      const newItem = {
        id: Date.now().toString(),
        name: cleanName,
        carbonScore: cleanScore,
        sustainabilityScore: cleanSub,
        emissionsKg: cleanEmissions,
        timestamp: new Date().toISOString()
      };
      
      const newBadges = [...state.badges];
      if (!newBadges.includes('Visionary Scanner')) {
        newBadges.push('Visionary Scanner');
      }
      
      return {
        ...state,
        scannedItems: [newItem, ...state.scannedItems],
        badges: newBadges
      };
    }
    
    case 'UPDATE_PROFILE': {
      const validation = validateProfilePayload(action.payload);
      if (!validation.valid) {
        console.error('Invalid profile payload rejected:', validation.error);
        return state;
      }
      const { name, target } = validation.sanitized;
      return {
        ...state,
        profile: {
          name,
          target
        }
      };
    }
    
    case 'RESET_STATE': {
      return {
        ...DEFAULT_STATE,
        points: 0,
        badges: ['Eco First Step'],
        activities: [],
        scannedItems: []
      };
    }
    
    default:
      return state;
  }
}

/**
 * Context Provider React component wrapper.
 * Syncs the global state changes to LocalStorage.
 *
 * @param {object} props - Component properties.
 * @param {React.ReactNode} props.children - Child elements to receive state access.
 * @returns {React.ReactElement} Provider element injecting dispatch and state.
 * @carbon-relevance Restores user's persistent emissions history and challenges to local context.
 */
export const CarbonProvider = ({ children }) => {
  const [state, dispatch] = useReducer(carbonReducer, null, () => {
    const local = loadState();
    return local || DEFAULT_STATE;
  });

  // Sync state to localStorage on modification
  useEffect(() => {
    if (state) {
      saveState(state);
    }
  }, [state]);

  return (
    <CarbonContext.Provider value={{ state, dispatch }}>
      {children}
    </CarbonContext.Provider>
  );
};
