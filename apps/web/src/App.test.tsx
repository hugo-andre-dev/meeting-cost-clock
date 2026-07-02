import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('App', () => {
  it('renders the setup form by default', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /start meeting/i })).toBeTruthy();
    expect(screen.getByText(/no meetings logged yet/i)).toBeTruthy();
  });

  it('rejects invalid attendee counts', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/attendees/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /start meeting/i }));
    expect(screen.getByRole('alert').textContent).toMatch(/attendees must be at least 1/i);
  });

  it('ticks the running cost while a meeting is active, then logs it to history on stop', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/meeting title/i), { target: { value: 'Standup' } });
    fireEvent.change(screen.getByLabelText(/attendees/i), { target: { value: '6' } });
    fireEvent.change(screen.getByLabelText(/avg hourly rate/i), { target: { value: '60' } });
    fireEvent.click(screen.getByRole('button', { name: /start meeting/i }));

    expect(screen.getByTestId('ticker').textContent).toContain('$0.00');

    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.getByTestId('ticker').textContent).toContain('$6.00');

    fireEvent.click(screen.getByRole('button', { name: /stop & log meeting/i }));

    expect(screen.getByText('Standup')).toBeTruthy();
    expect(screen.getByText(/total logged/i).textContent).toContain('$6.00');
  });
});
