import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AppHeader from '../../components/Common/AppHeader';
import AppFooter from '../../components/Common/AppFooter';
import AlignmentBanner from '../../components/Common/AlignmentBanner';

describe('Common UI Components', () => {
  describe('AppHeader', () => {
    it('renders navigation tabs and fires callback on click', () => {
      const tabs = ['dashboard', 'tracker'];
      const clickMock = vi.fn();
      
      render(
        <AppHeader 
          tabs={tabs} 
          activeTab="dashboard" 
          onTabClick={clickMock} 
          onKeyDown={vi.fn()} 
        />
      );

      expect(screen.getByRole('tablist')).toBeInTheDocument();
      const trackerBtn = screen.getByRole('tab', { name: /Tracker/i });
      expect(trackerBtn).toBeInTheDocument();
      
      fireEvent.click(trackerBtn);
      expect(clickMock).toHaveBeenCalledWith('tracker');
    });
  });

  describe('AppFooter', () => {
    it('renders platform attribution text', () => {
      render(<AppFooter />);
      expect(screen.getByText(/EcoPulse Carbon Awareness Platform/i)).toBeInTheDocument();
    });
  });

  describe('AlignmentBanner', () => {
    it('renders descriptions for three challenge columns', () => {
      render(
        <AlignmentBanner 
          understand="Column 1 description" 
          track="Column 2 description" 
          reduce="Column 3 description" 
        />
      );

      expect(screen.getByText(/Understand:/i)).toBeInTheDocument();
      expect(screen.getByText(/Column 1 description/i)).toBeInTheDocument();
      expect(screen.getByText(/Column 2 description/i)).toBeInTheDocument();
      expect(screen.getByText(/Column 3 description/i)).toBeInTheDocument();
    });
  });
});
