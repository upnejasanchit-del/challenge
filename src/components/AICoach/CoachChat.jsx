import React, { useCallback } from 'react';
import useCoachChat from '../../hooks/useCoachChat';
import ChatWindow from './ChatWindow';
import SmartSuggestions from './SmartSuggestions';

/**
 * CoachChat coordinates the AI Coach dashboard panel.
 * Driven by the `useCoachChat` hook and composed of `ChatWindow` and `SmartSuggestions` subcomponents.
 *
 * @returns {React.ReactElement} Coach tab panel view.
 * @carbon-relevance Empowers users with interactive carbon footprint coaching, analysis reviews, and tailored tips.
 */
export function CoachChat() {
  const {
    messages,
    inputVal,
    setInputVal,
    isTyping,
    announcement,
    handleSend,
    chatEndRef
  } = useCoachChat();

  /**
   * Safe callback to load selected smart quick prompts into text input.
   */
  const handleSuggestionClick = useCallback((text) => {
    setInputVal(text);
  }, [setInputVal]);

  return (
    <div 
      className="dashboard-grid"
      style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}
    >
      {/* Screen Reader Announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Main Chat Interface */}
      <section 
        className="glass-card" 
        style={{ gridColumn: 'span 8', minHeight: '450px', display: 'flex', flexDirection: 'column' }}
        aria-labelledby="coach-chat-title"
      >
        <h3 id="coach-chat-title" className="sr-only">Interactive Sustainability Coach Chat</h3>
        
        <div style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem' }}>🤖 AI Sustainability Coach</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Get instant tailored advice to trim emissions</p>
        </div>

        {/* Message Window Sub-component */}
        <ChatWindow 
          messages={messages} 
          isTyping={isTyping} 
          chatEndRef={chatEndRef} 
        />

        {/* Input area */}
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
          <label htmlFor="coach-chat-input" className="sr-only">Type message to sustainability coach</label>
          <input 
            id="coach-chat-input"
            type="text"
            className="form-input"
            style={{ flex: 1 }}
            placeholder="Ask: 'How do I reduce energy emissions?'"
            required
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={isTyping}
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isTyping}
            style={{ padding: '0.75rem 1.25rem' }}
          >
            Send
          </button>
        </form>
      </section>

      {/* Suggested prompts & static smart actions list */}
      <section 
        className="glass-card" 
        style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '1rem' }}
        aria-labelledby="coach-suggestions-title"
      >
        <h3 id="coach-suggestions-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem' }}>
          💡 Smart Quick Prompts
        </h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Click any question to ask your AI coach immediately:</p>
        
        {/* Quick Suggestions Sub-component */}
        <SmartSuggestions 
          onClickPrompt={handleSuggestionClick} 
          disabled={isTyping} 
        />

        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', marginTop: 'auto' }}>
          <h4 style={{ fontSize: '0.9rem', color: 'var(--brand-emerald)', marginBottom: '0.5rem' }}>Coach Recommendation Summary</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            Switching home lighting to LEDs reduces energy emissions by 80%. Consider buying refurbished smartphones to save 85 kg CO2e per upgrade.
          </p>
        </div>
      </section>
    </div>
  );
}

export default CoachChat;
