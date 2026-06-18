import React from 'react';

/**
 * DailyMissions displays a list of active community carbon missions and reward claim states.
 *
 * @param {object} props
 * @param {Array.<object>} props.challenges - Available challenge items.
 * @param {function} props.onClaimChallenge - Callback function invoked on mission completion claim.
 * @returns {React.ReactElement} Active daily missions layout.
 * @carbon-relevance Lists carbon footprint mitigation missions (car-free transit, meatless Sundays) to incentivize eco habit building.
 */
export function DailyMissions({ challenges, onClaimChallenge }) {
  return (
    <section 
      className="glass-card" 
      style={{ gridColumn: 'span 7' }}
      aria-labelledby="missions-title"
    >
      <div className="glass-card-header">
        <h3 id="missions-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}>
          Daily Climate Missions
        </h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Complete real actions to earn Green Tokens
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {challenges.map((chal) => {
          const isCompleted = chal.status === 'completed';
          return (
            <div 
              key={chal.id}
              style={{
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: isCompleted ? 'rgba(16, 185, 129, 0.05)' : 'var(--bg-tertiary)',
                borderColor: isCompleted ? 'hsla(158, 64%, 48%, 0.3)' : 'var(--glass-border)',
                transition: 'all var(--transition-fast)'
              }}
            >
              <div style={{ flex: 1, paddingRight: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.95rem', color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                    {chal.name}
                  </span>
                  <span 
                    style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.1rem 0.4rem', 
                      borderRadius: '4px',
                      backgroundColor: 'hsla(24, 94%, 50%, 0.15)',
                      color: 'var(--accent-orange)',
                      fontWeight: 600
                    }}
                  >
                    +{chal.points} pts
                  </span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {chal.description}
                </p>
              </div>
              
              <button 
                onClick={() => onClaimChallenge(chal.id)}
                disabled={isCompleted}
                className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
                style={{
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.8rem',
                  minWidth: '100px'
                }}
                aria-label={isCompleted ? `Mission ${chal.name} already claimed` : `Claim reward for completing ${chal.name}`}
              >
                {isCompleted ? 'Claimed ✓' : 'Claim Reward'}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default React.memo(DailyMissions);
