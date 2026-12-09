import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import InboxLayout from './InboxLayout';
import { conversations } from '@/lib/mockData';

beforeAll(() => {
  // jsdom does not implement scrollIntoView, which MessageList calls.
  Element.prototype.scrollIntoView = () => {};
});

afterEach(cleanup);

describe('InboxLayout', () => {
  const first = conversations[0];

  it('shows the welcome screen when no conversation is selected', () => {
    render(<InboxLayout />);

    expect(screen.getByRole('heading', { name: 'Welcome to Nexus Chat' })).toBeTruthy();
    expect(screen.queryByText('Select a conversation')).toBeNull();
  });

  it('opens the first conversation when Start chatting is clicked', () => {
    render(<InboxLayout />);

    fireEvent.click(screen.getByRole('button', { name: 'Start chatting' }));

    expect(screen.queryByRole('heading', { name: 'Welcome to Nexus Chat' })).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: first.contactName })).toBeTruthy();
    expect(screen.getByText(first.messages[0].text)).toBeTruthy();
  });
});
