import React from 'react';

/**
 * RegionalScoreboard renders a community leaderboard sorting peers.
 *
 * @param {object} props
 * @param {Array.<object>} props.leaderboard - Sorted list of peer positions.
 * @returns {React.ReactElement} Leaderboard table.
 * @carbon-relevance Gamifies sustainability, using social comparison and peer standing to drive behavioral changes.
 */
export function RegionalScoreboard({ leaderboard }) {
  return (
    <section 
      className="glass-card"
      aria-labelledby="leaderboard-title"
    >
      <h3 id="leaderboard-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '1rem' }}>
        Regional Scoreboard
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {leaderboard.map((user, idx) => (
          <div 
            key={idx}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.5rem 0.75rem',
              borderRadius: '6px',
              backgroundColor: user.isUser ? 'var(--brand-emerald-glow)' : 'transparent',
              border: user.isUser ? '1px solid hsla(158, 64%, 48%, 0.3)' : 'none'
            }}
          >
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: idx === 0 ? 'var(--accent-orange)' : 'var(--text-muted)', width: '20px' }}>
                #{idx + 1}
              </span>
              <span style={{ fontSize: '0.9rem', fontWeight: user.isUser ? 700 : 500 }}>
                {user.name}
              </span>
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-emerald)' }}>
              {user.score} pts
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default React.memo(RegionalScoreboard);
