import React from 'react';

/**
 * ChatWindow presents the scrollable conversation feed between the user and the AI Coach.
 *
 * @param {object} props
 * @param {Array.<object>} props.messages - List of chat message objects.
 * @param {boolean} props.isTyping - Status of AI thinking state.
 * @param {React.RefObject} props.chatEndRef - Anchored ref to trigger scroll alignment.
 * @returns {React.ReactElement} Dialogue area.
 * @carbon-relevance Visualizes the conversation history, allowing users to scroll through tailored reduction tips.
 */
export function ChatWindow({ messages, isTyping, chatEndRef }) {
  return (
    <div 
      style={{
        flex: 1,
        maxHeight: '300px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        paddingRight: '0.5rem',
        marginBottom: '1rem'
      }}
      tabIndex="0"
      aria-label="Coach dialogue logs"
    >
      {messages.map((msg) => (
        <div 
          key={msg.id}
          style={{
            alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            backgroundColor: msg.sender === 'user' ? 'var(--brand-emerald-glow)' : 'var(--bg-tertiary)',
            border: '1px solid',
            borderColor: msg.sender === 'user' ? 'hsla(158, 64%, 48%, 0.3)' : 'var(--glass-border)',
            color: 'var(--text-primary)',
            padding: '0.75rem 1rem',
            borderRadius: msg.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
            maxWidth: '80%',
            fontSize: '0.9rem',
            whiteSpace: 'pre-line'
          }}
        >
          <strong>{msg.sender === 'user' ? 'You' : 'Coach'}:</strong>
          <p style={{ marginTop: '0.25rem' }}>{msg.text}</p>
        </div>
      ))}
      {isTyping && (
        <div 
          style={{
            alignSelf: 'flex-start',
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
            fontStyle: 'italic'
          }}
        >
          Coach is analyzing your carbon footprint...
        </div>
      )}
      <div ref={chatEndRef} />
    </div>
  );
}

export default React.memo(ChatWindow);
