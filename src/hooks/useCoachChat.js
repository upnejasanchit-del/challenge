import { useState, useRef, useEffect, useCallback } from 'react';
import { useCarbon } from './useCarbon';
import { getCoachResponse } from '../utils/mockAIResponse';
import { validateChatInput } from '../utils/inputSanitizer';

/**
 * Custom hook to encapsulate dialogue operations with the AI Sustainability Coach.
 *
 * @returns {object} Form state variables, chat history, and dispatch handlers.
 * @property {Array.<object>} messages - The array of current chat logs.
 * @property {string} inputVal - The text input message query value.
 * @property {function} setInputVal - State setter for the text input field.
 * @property {boolean} isTyping - Flag indicating if the coach is currently calculating a reply.
 * @property {string} announcement - Accessibility text announced by screen readers.
 * @property {function} handleSend - Submit callback to send messages.
 * @property {React.RefObject} chatEndRef - Ref anchor used to trigger scroll-to-view alignment.
 * @carbon-relevance Directs conversational education, answering user questions on how to reduce transport, diet, and utility emissions based on local ledger history.
 */
export function useCoachChat() {
  const { totals, activities } = useCarbon();
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'coach',
      text: 'Welcome! I am your AI Sustainability Coach. I have analyzed your carbon ledger. How can I help you reduce emissions today?'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const chatEndRef = useRef(null);

  // Auto-scroll chat window when messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  /**
   * Safe submission handler. Sanitizes user messages, pushes them to the feed,
   * simulates AI response generation, and updates screen-reader states.
   *
   * @param {Event} e - Form submission event.
   */
  const handleSend = useCallback((e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    // Sanitize user inputs at validation layer before state update
    const userText = validateChatInput(inputVal);
    setInputVal('');

    if (!userText) return;

    // Append user message
    setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'user', text: userText }]);
    setIsTyping(true);

    // Simulate AI thinking and output
    setTimeout(() => {
      const responseText = getCoachResponse(userText, totals.grandTotal, activities);
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'coach', text: responseText }]);
      setIsTyping(false);
      
      // Update screen reader live-region announcement
      setAnnouncement(`AI Coach responds: ${responseText}`);
    }, 800);
  }, [inputVal, totals.grandTotal, activities]);

  return {
    messages,
    inputVal,
    setInputVal,
    isTyping,
    announcement,
    handleSend,
    chatEndRef
  };
}

export default useCoachChat;
