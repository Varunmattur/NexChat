'use client';

import { MessageSquare } from 'lucide-react';

interface EmptyStateProps {
  onStart?: () => void;
}

export default function EmptyState({ onStart }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-8 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-secondary">
        <MessageSquare className="h-9 w-9 text-primary" />
      </div>
      <h2 className="mb-2 text-lg font-semibold text-foreground">Welcome to Nexus Chat</h2>
      <p className="mb-6 max-w-xs text-sm text-muted-foreground">
        Pick up where you left off and start replying to your customers.
      </p>
      <button
        type="button"
        onClick={onStart}
        disabled={!onStart}
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Start chatting
      </button>
    </div>
  );
}
