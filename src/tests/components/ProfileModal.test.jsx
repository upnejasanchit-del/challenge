import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CarbonProvider } from '../../context/CarbonContext';
import ProfileModal from '../../components/Dashboard/ProfileModal';

describe('ProfileModal Component', () => {
  it('does not render when closed', () => {
    const { container } = render(
      <CarbonProvider>
        <ProfileModal isOpen={false} onClose={vi.fn()} />
      </CarbonProvider>
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders initial profile values when open', () => {
    render(
      <CarbonProvider>
        <ProfileModal isOpen={true} onClose={vi.fn()} />
      </CarbonProvider>
    );

    expect(screen.getByText(/Edit Profile Settings/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Eco Explorer');
    expect(screen.getByLabelText(/Monthly Target Budget/i)).toHaveValue(400);
  });

  it('displays validation error alert on invalid inputs', () => {
    render(
      <CarbonProvider>
        <ProfileModal isOpen={true} onClose={vi.fn()} />
      </CarbonProvider>
    );

    const nameInput = screen.getByLabelText(/Full Name/i);
    const targetInput = screen.getByLabelText(/Monthly Target Budget/i);
    const saveBtn = screen.getByRole('button', { name: /Save Settings/i });

    // Try empty name
    fireEvent.change(nameInput, { target: { value: '' } });
    fireEvent.click(saveBtn);
    expect(screen.getByRole('alert')).toHaveTextContent(/cannot be empty/i);

    // Try target budget under 50
    fireEvent.change(nameInput, { target: { value: 'Jane' } });
    fireEvent.change(targetInput, { target: { value: '20' } });
    fireEvent.click(saveBtn);
    expect(screen.getByRole('alert')).toHaveTextContent(/must be between 50 and 5000/i);
  });

  it('successfully updates user profile details and triggers close', () => {
    vi.useFakeTimers();
    const onCloseMock = vi.fn();

    render(
      <CarbonProvider>
        <ProfileModal isOpen={true} onClose={onCloseMock} />
      </CarbonProvider>
    );

    const nameInput = screen.getByLabelText(/Full Name/i);
    const targetInput = screen.getByLabelText(/Monthly Target Budget/i);
    const saveBtn = screen.getByRole('button', { name: /Save Settings/i });

    fireEvent.change(nameInput, { target: { value: 'Eco Master' } });
    fireEvent.change(targetInput, { target: { value: '300' } });
    fireEvent.click(saveBtn);

    // Check success status synchronously
    expect(screen.getByRole('status')).toHaveTextContent(/updated successfully/i);

    // Advance timer for modal closing callback
    act(() => {
      vi.advanceTimersByTime(1200);
    });

    expect(onCloseMock).toHaveBeenCalled();
    vi.useRealTimers();
  });
});
