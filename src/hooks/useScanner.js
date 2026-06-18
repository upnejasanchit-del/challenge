import { useState, useCallback } from 'react';
import { useCarbon } from './useCarbon';
import { getProductScanResult } from '../utils/mockAIResponse';
import { sanitizeScannerKey } from '../utils/inputSanitizer';

/**
 * Custom hook to encapsulate sustainability scanner simulation logic and actions.
 *
 * @returns {object} Scanner states, results, and action callbacks.
 * @property {string} selectedKey - Currently selected target product key.
 * @property {function} setSelectedKey - Setter for target product key.
 * @property {boolean} isScanning - Loading state indicating scanner is running.
 * @property {object|null} scanResult - Results object for analyzed item.
 * @property {function} handleScan - Callback to trigger camera scan simulation.
 * @property {function} handleLogActivity - Callback to log standard or green alternative emissions.
 * @carbon-relevance Links visual barcode/waste detection to emission tracking, motivating users to substitute high-carbon items with green alternatives.
 */
export function useScanner() {
  const { addActivity, addScannedItem } = useCarbon();
  const [selectedKey, setSelectedKey] = useState('plastic_bottle');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  /**
   * Triggers simulated item classification scan.
   * Leverages a short timer delay, persists logs in scanner history, and updates local state.
   */
  const handleScan = useCallback(() => {
    setIsScanning(true);
    setScanResult(null);

    // Validate select dropdown input key before simulation
    const cleanKey = sanitizeScannerKey(selectedKey);

    // Simulate scanning processing time
    setTimeout(() => {
      const result = getProductScanResult(cleanKey);
      setScanResult(result);
      setIsScanning(false);
      
      // Save item to scanner history state
      addScannedItem({
        name: result.name,
        carbonScore: result.carbonScore,
        sustainabilityScore: result.sustainabilityScore,
        emissionsKg: result.emissionsKg
      });
    }, 1200);
  }, [selectedKey, addScannedItem]);

  /**
   * Logs standard or green alternative activity to carbon context.
   * Cleans and resets the scanning views upon completion.
   *
   * @param {boolean} alternativeChosen - True if user chose low-carbon alternative.
   */
  const handleLogActivity = useCallback((alternativeChosen) => {
    if (!scanResult) return;
    
    // If user opts for the eco alternative, they log the green activity
    if (alternativeChosen) {
      addActivity({
        category: 'shopping',
        type: 'packaged_goods',
        quantity: 1,
        date: new Date().toISOString().split('T')[0],
        notes: `Green Alternative: Chosen instead of ${scanResult.name}`
      });
      alert('Congratulations! You logged the green alternative. Keep up the high score!');
    } else {
      // Log the standard carbon impact
      addActivity({
        category: scanResult.category.toLowerCase(),
        type: scanResult.category === 'Food' ? 'beef' : 'packaged_goods',
        quantity: 1,
        date: new Date().toISOString().split('T')[0],
        notes: `Logged original: ${scanResult.name}`
      });
      alert('Activity logged. Check your dashboard to monitor total emissions.');
    }
    setScanResult(null);
  }, [scanResult, addActivity]);

  return {
    selectedKey,
    setSelectedKey,
    isScanning,
    scanResult,
    handleScan,
    handleLogActivity
  };
}

export default useScanner;
