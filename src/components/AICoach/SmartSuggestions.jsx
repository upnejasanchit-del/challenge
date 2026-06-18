import React from 'react';

/**
 * SmartSuggestions displays pre-constructed prompts for the user to query.
 *
 * @param {object} props
 * @param {function} props.onClickPrompt - Callback function when suggestion is selected.
 * @param {boolean} props.disabled - State of inputs (disables click when AI is typing).
 * @returns {React.ReactElement} Quick suggestions layout.
 * @carbon-relevance Accelerates access to carbon reduction advice (transport, home energy, food diet audit).
 */
export function SmartSuggestions({ onClickPrompt, disabled }) {
  const SUGGESTIONS = [
    { text: 'Analyze my carbon footprint', label: '📊 Analyze my carbon footprint' },
    { text: 'How to reduce transport emissions?', label: '🚗 Transport reduction tips' },
    { text: 'Tips for saving energy', label: '⚡ Energy efficiency strategies' },
    { text: 'What is a sustainable food diet?', label: '🍎 Low carbon diet advice' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {SUGGESTIONS.map((item, idx) => (
        <button 
          key={idx}
          onClick={() => onClickPrompt(item.text)}
          className="btn btn-secondary"
          style={{ fontSize: '0.85rem', justifyContent: 'flex-start', textAlign: 'left' }}
          disabled={disabled}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default React.memo(SmartSuggestions);
