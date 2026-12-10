import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import './SegmentedControl.css';

export interface SegmentedControlOption {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  /** Names the group for screen readers, such as "Account type". */
  label: string;
  /** Two to four short options. */
  options: SegmentedControlOption[];
  /** The selected value, when your app controls it. */
  value?: string;
  /** The value selected at first, when the component controls itself. */
  defaultValue?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** `pill` switches accounts, `card` switches views inside a panel. */
  shape?: 'pill' | 'card';
  className?: string;
}

const steps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export function SegmentedControl({ label, options, value, defaultValue, onChange, shape = 'pill', className }: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const selected = value ?? inner;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  // If nothing matches, the first option stays reachable with Tab.
  const current = Math.max(0, options.findIndex((o) => o.value === selected));

  const select = (next: string) => {
    if (next === selected) return;
    setInner(next);
    onChange?.(next);
  };

  const handleKey = (event: KeyboardEvent, index: number) => {
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + options.length) % options.length;
    select(options[next].value);
    buttons.current[next]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={label} className={['acorn-segmented', `acorn-segmented--${shape}`, className].filter(Boolean).join(' ')}>
      {options.map((option, i) => (
        <button
          key={option.value}
          ref={(el) => { buttons.current[i] = el; }}
          type="button"
          role="radio"
          aria-checked={option.value === selected}
          tabIndex={i === current ? 0 : -1}
          className="acorn-segmented__option"
          onClick={() => select(option.value)}
          onKeyDown={(event) => handleKey(event, i)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
