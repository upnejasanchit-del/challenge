import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CarbonProvider } from '../../context/CarbonContext';
import { useCoachChat } from '../../hooks/useCoachChat';

const wrapper = ({ children }) => React.createElement(CarbonProvider, null, children);

describe('useCoachChat Custom Hook', () => {
  it('should initialize with welcome message and empty input', () => {
    const { result } = renderHook(() => useCoachChat(), { wrapper });
    
    expect(result.current.messages).toHaveLength(1);
    expect(result.current.messages[0].text).toContain('Welcome! I am your AI Sustainability Coach');
    expect(result.current.inputVal).toBe('');
    expect(result.current.isTyping).toBe(false);
  });

  it('submits a user message and generates mock advice', async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useCoachChat(), { wrapper });

    act(() => {
      result.current.setInputVal('energy tips');
    });

    act(() => {
      // Simulate form submit event
      const mockEvent = { preventDefault: vi.fn() };
      result.current.handleSend(mockEvent);
    });

    // User message should appear instantly
    expect(result.current.messages).toHaveLength(2);
    expect(result.current.messages[1].sender).toBe('user');
    expect(result.current.messages[1].text).toBe('energy tips');
    expect(result.current.isTyping).toBe(true);

    // Fast-forward simulated AI reply timer
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    // Check reply generated
    expect(result.current.messages).toHaveLength(3);
    expect(result.current.messages[2].sender).toBe('coach');
    expect(result.current.messages[2].text).toContain('Home energy carbon emissions come from');
    expect(result.current.isTyping).toBe(false);
    expect(result.current.announcement).toContain('AI Coach responds:');

    vi.useRealTimers();
  });
});
