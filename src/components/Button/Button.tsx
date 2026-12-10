import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import './Button.css';

export type ButtonTreatment = 'primary' | 'lesson' | 'highlight' | 'text';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` moves a task forward, `lesson` is the compact card action, `highlight` is playful, `text` cancels or goes back. */
  treatment?: ButtonTreatment;
  /** Fills the width of its container. Use it for the main action on mobile. */
  fullWidth?: boolean;
  /** Shows a spinner and blocks clicks while work is in progress. */
  loading?: boolean;
  /** 16px icon after the label. */
  trailingIcon?: ReactNode;
}

const Spinner = () => (
  <svg className="acorn-button__spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { treatment = 'primary', fullWidth = false, loading = false, trailingIcon, type = 'button', className, onClick, children, ...rest },
  ref,
) {
  const end = loading ? <Spinner /> : trailingIcon;

  // While loading the button stays focusable, so keyboard users keep their place.
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      className={['acorn-button', `acorn-button--${treatment}`, fullWidth && 'acorn-button--full', className].filter(Boolean).join(' ')}
      aria-busy={loading || undefined}
      aria-disabled={loading || rest['aria-disabled']}
      onClick={handleClick}
    >
      {children}
      {end && <span className="acorn-button__icon" aria-hidden="true">{end}</span>}
    </button>
  );
});
