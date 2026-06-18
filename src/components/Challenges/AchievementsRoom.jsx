import React from 'react';

/**
 * AchievementsRoom displays achievements and unlocked badge indicators.
 *
 * @param {object} props
 * @param {Array.<string>} props.badges - Collection of unlocked badge names.
 * @returns {React.ReactElement} Grid of badges.
 * @carbon-relevance Provides gamified achievements to encourage continuous footprint logging and mitigation.
 */
export function AchievementsRoom({ badges }) {
  const ALL_BADGES = [
    { title: 'Eco First Step', desc: 'Welcome badge', emoji: '🌱' },
    { title: 'Active Tracker', desc: 'Log your first action', emoji: '✏️' },
    { title: 'Challenger Initiate', desc: 'Complete 1 mission', emoji: '⚔️' },
    { title: 'Sustainer Master', desc: 'Complete 3 missions', emoji: '👑' },
    { title: 'Visionary Scanner', desc: 'Scan first product', emoji: '📷' },
    { title: 'Carbon Aware', desc: 'Log major footprint activity', emoji: '💡' }
  ];

  return (
    <section 
      className="glass-card"
      aria-labelledby="badge-title"
    >
      <h3 id="badge-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '1rem' }}>
        Achievements Room
      </h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
        Unlock these by tracking activities, scanning products, and completing challenges.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.75rem' }}>
        {ALL_BADGES.map((meta, idx) => {
          const isUnlocked = badges.includes(meta.title);
          return (
            <div 
              key={idx}
              style={{
                padding: '0.5rem',
                border: '1px solid',
                borderColor: isUnlocked ? 'var(--glass-border)' : 'rgba(255,255,255,0.03)',
                borderRadius: '8px',
                textAlign: 'center',
                background: isUnlocked ? 'var(--bg-tertiary)' : 'rgba(0,0,0,0.2)',
                opacity: isUnlocked ? 1 : 0.35,
                position: 'relative'
              }}
              title={meta.desc}
            >
              <div style={{ fontSize: '1.5rem' }}>{meta.emoji}</div>
              <div style={{ fontSize: '0.7rem', fontWeight: 600, marginTop: '0.25rem', color: 'var(--text-primary)' }}>
                {meta.title}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default React.memo(AchievementsRoom);
