/**
 * Button Component - Neo-Brutalism Design System
 */

import React, { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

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
  /** Render as a different element (e.g., react-router Link) */
  asChild?: boolean;
}

/** Build the button class list */
export function buttonClasses(
  variant: NonNullable<ButtonProps['variant']>,
  size: NonNullable<ButtonProps['size']>,
  fullWidth: boolean,
  className: string
): string {
  const base = 'btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = size !== 'default' ? `btn-${size}` : '';
  const widthClass = fullWidth ? 'btn-full' : '';
  return [base, variantClass, sizeClass, widthClass, className].filter(Boolean).join(' ');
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
      className = '',
      children,
      asChild = false,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const combinedClassName = buttonClasses(variant, size, fullWidth, className);

    // ── asChild: merge styles/classes into the single child element (Link, a, etc.) ──
    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<Record<string, unknown>>;
      const childProps = child.props as Record<string, unknown>;
      const childChildren = childProps.children as ReactNode;
      const mergedChildren =
        leftIcon || rightIcon ? (
          <>
            {leftIcon && (
              <span className="inline-flex shrink-0" aria-hidden="true">
                {leftIcon}
              </span>
            )}
            {childChildren}
            {rightIcon && (
              <span className="inline-flex shrink-0" aria-hidden="true">
                {rightIcon}
              </span>
            )}
          </>
        ) : (childChildren as ReactNode);

      return React.cloneElement(
        child,
        {
          ...props,
          className: [combinedClassName, childProps.className].filter(Boolean).join(' '),
          'aria-disabled': isDisabled || undefined,
          'aria-busy': loading || undefined,
        },
        mergedChildren
      );
    }

    return (
      <button
        className={combinedClassName}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin"
              aria-hidden="true"
            />
            <span>Cargando...</span>
          </span>
        ) : (
          <>
            {leftIcon && (
              <span className="inline-flex shrink-0" aria-hidden="true">
                {leftIcon}
              </span>
            )}
            {children != null && <span className="truncate">{children}</span>}
            {rightIcon && (
              <span className="inline-flex shrink-0" aria-hidden="true">
                {rightIcon}
              </span>
            )}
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
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      size = 'default',
      variant = 'ghost',
      'aria-label': ariaLabel,
      disabled,
      className = '',
      ...props
    },
    ref
  ) => {
    const combined = [
      'btn',
      `btn-${variant}`,
      size !== 'default' ? `btn-${size}` : '',
      'btn-icon',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        className={combined}
        disabled={disabled}
        aria-disabled={disabled}
        aria-label={ariaLabel}
        {...props}
      >
        <span className="inline-flex items-center justify-center" aria-hidden="true">
          {icon}
        </span>
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';