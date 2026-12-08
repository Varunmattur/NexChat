'use client';

import { useReducer } from 'react';
import { cn } from '@/lib/utils';
import { initialState, KEYPAD, pressKey } from '@/lib/calculator';
import type { CalculatorKey } from '@/types/calculator';

const OPERATOR_KEYS: CalculatorKey[] = ['+', '-', 'x', '/', '='];

export default function Calculator() {
  const [state, dispatch] = useReducer(pressKey, initialState);

  return (
    <div className="w-full max-w-xs rounded-2xl border border-border bg-card p-4 shadow-sm">
      <output
        aria-live="polite"
        aria-label="Calculator display"
        className="mb-4 block truncate rounded-lg bg-background px-4 py-3 text-right text-3xl font-semibold text-foreground"
      >
        {state.display}
      </output>
      <div className="grid grid-cols-4 gap-2">
        {KEYPAD.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            aria-label={label}
            onClick={() => dispatch(key)}
            className={cn(
              'h-14 rounded-lg text-lg font-medium transition-colors hover:opacity-90',
              OPERATOR_KEYS.includes(key)
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-foreground',
              key === 'C' && 'col-span-4 bg-muted text-muted-foreground'
            )}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
