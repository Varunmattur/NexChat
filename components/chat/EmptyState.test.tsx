import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import EmptyState from './EmptyState';

afterEach(cleanup);

describe('EmptyState', () => {
  it('shows the welcome heading instead of the old placeholder', () => {
    render(<EmptyState onStart={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Welcome to Nexus Chat' })).toBeTruthy();
    expect(screen.queryByText('Select a conversation')).toBeNull();
  });

  it('renders an accessible Start chatting button that calls onStart', () => {
    const onStart = vi.fn();
    render(<EmptyState onStart={onStart} />);

    fireEvent.click(screen.getByRole('button', { name: 'Start chatting' }));

    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('disables the Start chatting button when there is nothing to start', () => {
    render(<EmptyState />);

    expect(screen.getByRole('button', { name: 'Start chatting' }).hasAttribute('disabled')).toBe(true);
  });
});
