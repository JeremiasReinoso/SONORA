/**
 * Input Component - Neo-Brutalism Design System
 */

import React, { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text */
  label?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Error message */
  error?: string;
  /** Hint text */
  hint?: string;
  /** Left icon */
  leftIcon?: ReactNode;
  /** Right icon */
  rightIcon?: ReactNode;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      placeholder,
      error,
      hint,
      leftIcon,
      rightIcon,
      disabled,
      readOnly,
      required,
      id,
      styleVars,
      className = '',
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${React.useId()}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint ? `${inputId}-hint` : undefined;

    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    const hasLeftIcon = Boolean(leftIcon);

    return (
      <div className="input-wrapper" style={style}>
        {label && (
          <label htmlFor={inputId} className="input-label">
            {label}
            {required && <span className="text-error ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <div className={hasLeftIcon ? 'input-with-icon' : ''}>
          {leftIcon && (
            <span className="input-icon" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`input ${error ? 'input-error' : ''} ${className}`}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}
            aria-required={required}
            {...props}
          />
          {rightIcon && (
            <span className="input-icon" style={{ left: 'auto', right: '0.75rem' }} aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </div>
        {error && (
          <p id={errorId} className="input-error-text" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="input-hint">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/** Textarea component */
export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
  rows?: number;
  styleVars?: Record<CSSCustomProperty, string>;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      placeholder,
      error,
      hint,
      rows = 4,
      disabled,
      readOnly,
      required,
      id,
      styleVars,
      className = '',
      ...props
    },
    ref
  ) => {
    const textareaId = id || `textarea-${React.useId()}`;
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint ? `${textareaId}-hint` : undefined;

    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    return (
      <div className="input-wrapper" style={style}>
        {label && (
          <label htmlFor={textareaId} className="input-label">
            {label}
            {required && <span className="text-error ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={`input ${error ? 'input-error' : ''} ${className}`}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          rows={rows}
          aria-invalid={Boolean(error)}
          aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}
          aria-required={required}
          {...props}
        />
        {error && (
          <p id={errorId} className="input-error-text" role="alert">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="input-hint">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';