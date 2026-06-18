import React from 'react';

/**
 * ScannerViewfinder renders the camera simulation overlay frame, classification loader,
 * product key selection dropdown, and activation trigger.
 *
 * @param {object} props
 * @param {string} props.selectedKey - Selected item code template key.
 * @param {function} props.onKeyChange - Setter callback for selected item.
 * @param {boolean} props.isScanning - Active scanner loading indicator state.
 * @param {function} props.onScan - Click event handler executing scan simulation.
 * @returns {React.ReactElement} Camera overlay.
 * @carbon-relevance Whitelists product categories selected for lifecycle footprint review.
 */
export function ScannerViewfinder({ selectedKey, onKeyChange, isScanning, onScan }) {
  return (
    <section 
      className="glass-card" 
      style={{ gridColumn: 'span 6', display: 'flex', flexDirection: 'column', gap: '1rem' }}
      aria-labelledby="scanner-view-title"
    >
      <h3 id="scanner-view-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}>
        Simulated AI Vision Scanner
      </h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        Select a product type to scan. Point your simulated lens to assess materials, lifecycle carbon, and sustainability scores.
      </p>

      {/* Viewfinder Graphics */}
      <div 
        style={{
          position: 'relative',
          height: '220px',
          backgroundColor: '#0a0e17',
          borderRadius: '12px',
          border: '2px dashed var(--brand-emerald)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Scanning Line overlay */}
        {isScanning && (
          <div 
            style={{
              position: 'absolute',
              left: 0,
              width: '100%',
              height: '4px',
              backgroundColor: 'var(--brand-emerald)',
              boxShadow: '0 0 15px var(--brand-emerald)',
              zIndex: 3,
              animation: 'scan-animation 1.5s infinite linear'
            }}
          />
        )}

        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {isScanning ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span>📷 Activating Lens Matrix...</span>
              <span style={{ fontSize: '0.75rem' }}>Running neural classification models</span>
            </div>
          ) : (
            <div>
              <span style={{ fontSize: '2rem' }}>🔍</span>
              <p style={{ marginTop: '0.5rem' }}>Ready to Scan</p>
            </div>
          )}
        </div>
      </div>

      {/* Select template target */}
      <div className="form-group">
        <label htmlFor="scanner-item-selector" className="form-label">Select Scanning Target</label>
        <select 
          id="scanner-item-selector" 
          className="form-select"
          value={selectedKey}
          onChange={(e) => onKeyChange(e.target.value)}
          disabled={isScanning}
        >
          <option value="plastic_bottle">Plastic Water Bottle (Waste)</option>
          <option value="beef_patty">Beef Patty (Food Receipt)</option>
          <option value="disposable_cup">Paper Coffee Cup (Waste/Product)</option>
          <option value="cheap_tshirt">Fast-Fashion Shirt (Product Tag)</option>
          <option value="new_smartphone">New Generation Smartphone (Box/Receipt)</option>
        </select>
      </div>

      <button 
        onClick={onScan}
        disabled={isScanning}
        className="btn btn-primary"
        style={{ width: '100%', padding: '0.75rem' }}
      >
        {isScanning ? 'Scanning...' : 'Scan Product / Receipt'}
      </button>
    </section>
  );
}

export default React.memo(ScannerViewfinder);
