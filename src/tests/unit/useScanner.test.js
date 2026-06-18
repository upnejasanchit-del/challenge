import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CarbonProvider } from '../../context/CarbonContext';
import { useScanner } from '../../hooks/useScanner';

const wrapper = ({ children }) => React.createElement(CarbonProvider, null, children);

describe('useScanner Custom Hook', () => {
  it('should initialize with plastic bottle selected', () => {
    const { result } = renderHook(() => useScanner(), { wrapper });
    
    expect(result.current.selectedKey).toBe('plastic_bottle');
    expect(result.current.isScanning).toBe(false);
    expect(result.current.scanResult).toBeNull();
  });

  it('runs the scanning classification loop and retrieves product data', async () => {
    vi.useFakeTimers();
    // Mock window alert to avoid test console noise
    const originalAlert = window.alert;
    window.alert = vi.fn();

    const { result } = renderHook(() => useScanner(), { wrapper });

    act(() => {
      result.current.setSelectedKey('beef_patty');
    });

    act(() => {
      result.current.handleScan();
    });

    expect(result.current.isScanning).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(result.current.isScanning).toBe(false);
    expect(result.current.scanResult).not.toBeNull();
    expect(result.current.scanResult.name).toBe('Beef Patty (Red Meat)');
    expect(result.current.scanResult.sustainabilityScore).toBe('F');

    // Test logging standard item
    act(() => {
      result.current.handleLogActivity(false);
    });

    expect(result.current.scanResult).toBeNull(); // resets on log
    expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('Activity logged'));

    window.alert = originalAlert;
    vi.useRealTimers();
  });
});
