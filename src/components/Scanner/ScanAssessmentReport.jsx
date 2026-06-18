import React from 'react';

/**
 * ScanAssessmentReport displays the environmental impact score card, analysis breakdown,
 * and low-carbon alternatives log triggers.
 *
 * @param {object} props
 * @param {object|null} props.scanResult - The result item dataset fetched on successful classification.
 * @param {function} props.onLogActivity - Callback that triggers logging action (logs alternative when passed true).
 * @returns {React.ReactElement} Assessment view.
 * @carbon-relevance Educates users on product carbon scores and guides active emissions reductions via product substitutions.
 */
export function ScanAssessmentReport({ scanResult, onLogActivity }) {
  if (!scanResult) {
    return (
      <section 
        className="glass-card" 
        style={{ gridColumn: 'span 6', minHeight: '380px', display: 'flex', flexDirection: 'column' }}
        aria-labelledby="scanner-results-title"
      >
        <h3 id="scanner-results-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', marginBottom: '1rem' }}>
          Scan Assessment Report
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, border: '1px dashed var(--glass-border)', borderRadius: '8px', padding: '2rem' }}>
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.85rem' }}>
            Scan an item using the viewfinder panel on the left to see the environmental impact analysis and alternatives suggestions.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section 
      className="glass-card" 
      style={{ gridColumn: 'span 6', minHeight: '380px', display: 'flex', flexDirection: 'column' }}
      aria-labelledby="scanner-results-title"
    >
      <h3 id="scanner-results-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', marginBottom: '1rem' }}>
        Scan Assessment Report
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
        {/* Top overview */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {scanResult.name}
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Class: {scanResult.category}</p>
          </div>
          <div 
            style={{
              backgroundColor: scanResult.carbonScore > 40 ? 'var(--brand-emerald-glow)' : 'rgba(239, 68, 68, 0.1)',
              border: '1px solid',
              borderColor: scanResult.carbonScore > 40 ? 'var(--brand-emerald)' : 'var(--accent-red)',
              padding: '0.5rem',
              borderRadius: '8px',
              textAlign: 'center',
              minWidth: '55px'
            }}
          >
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Eco Grade</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{scanResult.sustainabilityScore}</div>
          </div>
        </div>

        {/* Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'var(--bg-tertiary)', padding: '0.75rem', borderRadius: '8px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Carbon Score</span>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--brand-emerald)' }}>
              {scanResult.carbonScore}/100
            </div>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Est. Footprint</span>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-orange)' }}>
              {scanResult.emissionsKg} kg CO2e
            </div>
          </div>
        </div>

        {/* Lifecycle analysis */}
        <div>
          <h5 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Impact Analysis</h5>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.4 }}>
            {scanResult.analysis}
          </p>
        </div>

        {/* Alternatives suggestion list */}
        <div>
          <h5 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-emerald)', marginBottom: '0.5rem' }}>
            🌱 Low-Carbon Alternatives
          </h5>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {scanResult.alternatives.map((alt, idx) => (
              <div key={idx} style={{ border: '1px solid var(--glass-border)', padding: '0.5rem', borderRadius: '6px', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>{alt.name}</span>
                  <span style={{ color: 'var(--brand-emerald)' }}>{alt.reduction}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{alt.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
          <button 
            onClick={() => onLogActivity(true)}
            className="btn btn-primary"
            style={{ flex: 1, padding: '0.5rem 1rem', fontSize: '0.85rem' }}
          >
            Log Green Alternative
          </button>
          <button 
            onClick={() => onLogActivity(false)}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
          >
            Log Original
          </button>
        </div>
      </div>
    </section>
  );
}

export default React.memo(ScanAssessmentReport);
