import { useState, useCallback } from 'react';
import { useCarbon } from './useCarbon';
import { validateActivityPayload, sanitizeSelectValue } from '../utils/inputSanitizer';

/**
 * Custom hook to abstract shared form state, validation, and submission logic for carbon footprint tracking.
 * This hook explicitly supports the **TRACK** objective of the platform by standardizing activity logging.
 *
 * Security features:
 * - Whitelist validation of activity type against allowed values.
 * - Numeric bounds checking on quantity fields.
 * - Full HTML sanitization of free-text notes.
 * - ISO date format validation.
 *
 * @param {string} category - The activity category ('transport', 'energy', 'food', 'shopping').
 * @param {string} defaultType - The default item type for the category (e.g., 'car_petrol', 'electricity_kwh').
 * @param {string} validationErrorMessage - Custom error message for invalid numeric inputs.
 * @param {string[]} allowedTypes - Whitelist of valid type values for the category select input.
 * @returns {object} Form state variables and submission event handlers.
 * @property {object} formData - Form input values state (type, quantity, date, notes).
 * @property {function} setFieldValue - Setter function for form fields.
 * @property {string} error - Validation error message state.
 * @property {boolean} success - Flag signaling successful activity logs.
 * @property {function} handleSubmit - Callback triggering form submission and validation layers.
 * @carbon-relevance Handles validation and cleaning of inputs for transport distance, diet portions, or energy consumption before logging.
 */
export function useActivityForm(category, defaultType, validationErrorMessage, allowedTypes = []) {
  const { addActivity } = useCarbon();
  const [formData, setFormData] = useState({
    type: defaultType,
    quantity: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  /**
   * Safe setter for individual form fields.
   *
   * @param {string} field - Field name to update.
   * @param {string} value - New field value.
   */
  const setFieldValue = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  /**
   * Reset form values to default state.
   */
  const resetForm = useCallback(() => {
    setFormData({
      type: defaultType,
      quantity: '',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
  }, [defaultType]);

  /**
   * Unified submit handler with embedded validation, whitelist checking, and sanitization.
   *
   * @param {Event} e - Form submission event.
   */
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate type against whitelist if provided
    const cleanType = allowedTypes.length > 0
      ? sanitizeSelectValue(formData.type, allowedTypes, defaultType)
      : formData.type;

    // Build payload structure
    const payload = {
      category,
      type: cleanType,
      quantity: formData.quantity,
      date: formData.date,
      notes: formData.notes
    };

    // Run inputs through centralized validation layer
    const validation = validateActivityPayload(payload);
    if (!validation.valid) {
      setError(validationErrorMessage || validation.error || 'Please enter a valid positive quantity.');
      return;
    }

    // Add activity to global ledger context
    addActivity(validation.sanitized);

    setSuccess(true);
    resetForm();

    setTimeout(() => setSuccess(false), 3000);
  }, [formData, addActivity, category, defaultType, validationErrorMessage, resetForm, allowedTypes]);

  return {
    formData,
    setFieldValue,
    error,
    success,
    handleSubmit
  };
}

export default useActivityForm;
