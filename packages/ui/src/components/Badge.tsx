/**
 * Badge Component - Neo-Brutalism Design System
 */

import React, { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Visual variant */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';
  /** Size variant */
  size?: 'sm' | 'default' | 'lg';
  /** Dot indicator */
  dot?: boolean;
  /** Dot color override */
  dotColor?: string;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'primary',
      size = 'default',
      dot = false,
      dotColor,
      styleVars,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      primary: 'badge-primary',
      secondary: 'badge-secondary',
      success: 'badge-success',
      warning: 'badge-warning',
      error: 'badge-error',
      outline: 'badge-outline'
    };

    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: { padding: '0.125rem 0.5rem', fontSize: '0.625rem' },
      default: { padding: '0.25rem 0.75rem', fontSize: '0.75rem' },
      lg: { padding: '0.375rem 1rem', fontSize: '0.875rem' }
    };

    const style: React.CSSProperties = {
      ...sizeStyles[size],
      ...(styleVars as React.CSSProperties)
    };

    const combinedClassName = ['badge', variantClasses[variant], className].filter(Boolean).join(' ');

    return (
      <span
        ref={ref}
        className={combinedClassName}
        style={style}
        {...props}
      >
        {dot && (
          <span
            className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 flex-shrink-0"
            style={{ backgroundColor: dotColor || 'currentColor' }}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';