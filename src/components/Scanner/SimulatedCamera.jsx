import React from 'react';
import useScanner from '../../hooks/useScanner';
import ScannerViewfinder from './ScannerViewfinder';
import ScanAssessmentReport from './ScanAssessmentReport';

/**
 * SimulatedCamera coordinates the AI Vision classification panel.
 * Composes the ScannerViewfinder and ScanAssessmentReport widgets.
 *
 * @returns {React.ReactElement} Scanner panel view.
 * @carbon-relevance Simulates item waste audits, helping users logging green alternatives in place of high-carbon purchases.
 */
export function SimulatedCamera() {
  const {
    selectedKey,
    setSelectedKey,
    isScanning,
    scanResult,
    handleScan,
    handleLogActivity
  } = useScanner();

  return (
    <div 
      className="dashboard-grid"
      style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}
    >
      {/* Scanner Viewfinder Box */}
      <ScannerViewfinder 
        selectedKey={selectedKey}
        onKeyChange={setSelectedKey}
        isScanning={isScanning}
        onScan={handleScan}
      />

      {/* Scanner Results Panel */}
      <ScanAssessmentReport 
        scanResult={scanResult}
        onLogActivity={handleLogActivity}
      />
    </div>
  );
}

export default SimulatedCamera;
