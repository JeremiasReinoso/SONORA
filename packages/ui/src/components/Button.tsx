/**
 * Button Component - Neo-Brutalism Design System
 */

import React, { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Size variant */
  size?: 'sm' | 'default' | 'lg' | 'xl';
  /** Full width */
  fullWidth?: boolean;
  /** Left icon */
  leftIcon?: ReactNode;
  /** Right icon */
  rightIcon?: ReactNode;
  /** Loading state */
  loading?: boolean;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

/** Button component with Neo-Brutalism styling */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'default',
      fullWidth = false,
      leftIcon,
      rightIcon,
      loading = false,
      disabled,
      styleVars,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    const baseClasses = 'btn';
    const variantClasses = `btn-${variant}`;
    const sizeClasses = size !== 'default' ? `btn-${size}` : '';
    const widthClasses = fullWidth ? 'btn-full' : '';

    const combinedClassName = [baseClasses, variantClasses, sizeClasses, widthClasses, className]
      .filter(Boolean)
      .join(' ');

    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    return (
      <button
        ref={ref}
        className={combinedClassName}
        style={style}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="spinner" aria-hidden="true" />
            <span>Cargando...</span>
          </span>
        ) : (
          <>
            {leftIcon && <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>}
            <span className="truncate">{children}</span>
            {rightIcon && <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

/** Icon-only button variant */
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon to display */
  icon: ReactNode;
  /** Size variant */
  size?: 'sm' | 'default' | 'lg';
  /** Visual variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Aria label (required for accessibility) */
  'aria-label': string;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      size = 'default',
      variant = 'ghost',
      'aria-label': ariaLabel,
      disabled,
      styleVars,
      className = '',
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'btn-sm',
      default: '',
      lg: 'btn-lg'
    };

    const combinedClassName = ['btn', `btn-${variant}`, sizeClasses[size], className]
      .filter(Boolean)
      .join(' ');

    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};
    // Make icon buttons square
    style.width = style.height = undefined;

    return (
      <button
        ref={ref}
        className={combinedClassName}
        style={style}
        disabled={disabled}
        aria-disabled={disabled}
        aria-label={ariaLabel}
        {...props}
      >
        <span className="flex items-center justify-center" aria-hidden="true">
          {icon}
        </span>
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';