/**
 * Reusable loading indicator components for Suspense fallbacks
 * and transition pending states.
 *
 * @module LoadingSpinner
 */

/**
 * Full-page loading fallback for React.Suspense boundaries.
 * @returns {React.ReactElement} Centered loading message with status role.
 */
export function SuspenseFallback() {
  return (
    <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--brand-emerald)' }} role="status">
      Loading EcoPulse modules...
    </div>
  );
}

/**
 * Floating transition indicator shown during React useTransition pending states.
 * @param {object} props
 * @param {boolean} props.isPending - Whether a transition is currently pending.
 * @returns {React.ReactElement|null} Floating indicator or null.
 */
export function TransitionIndicator({ isPending }) {
  if (!isPending) return null;
  return (
    <div
      style={{
        position: 'fixed',
        top: '70px',
        right: '20px',
        padding: '0.4rem 0.8rem',
        background: 'var(--brand-emerald-glow)',
        border: '1px solid var(--brand-emerald)',
        borderRadius: '4px',
        fontSize: '0.8rem',
        color: 'var(--brand-emerald)',
        zIndex: 99
      }}
      role="status"
    >
      Rendering modules...
    </div>
  );
}
