'use client';

import React, { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'border' | 'ghost' | 'warning';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** Icon to display before the label */
  iconLeft?: ReactNode;
  /** Icon to display after the label */
  iconRight?: ReactNode;
  /** Full width button */
  fullWidth?: boolean;
  /** Loading state */
  isLoading?: boolean;
  /** Button contents */
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      iconLeft,
      iconRight,
      fullWidth = false,
      isLoading = false,
      disabled,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        className={`btn btn--${variant} btn--${size} ${fullWidth ? 'btn--full-width' : ''} ${isLoading ? 'btn--loading' : ''} ${className}`}
        disabled={isDisabled}
        {...props}
      >
        {isLoading && (
          <span className="btn__spinner" aria-hidden="true" />
        )}
        {iconLeft && !isLoading && (
          <span className="btn__icon btn__icon--left">{iconLeft}</span>
        )}
        <span className="btn__label">{children}</span>
        {iconRight && !isLoading && (
          <span className="btn__icon btn__icon--right">{iconRight}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
