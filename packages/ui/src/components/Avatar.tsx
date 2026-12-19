/**
 * Avatar Component - Neo-Brutalism Design System
 */

import React, { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  /** Image source */
  src?: string;
  /** Alt text for image */
  alt?: string;
  /** Fallback content (initials, icon) */
  fallback?: ReactNode;
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
  /** Shape */
  shape?: 'circle' | 'square';
  /** Status indicator */
  status?: 'online' | 'offline' | 'busy' | 'away';
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

const sizeClasses = {
  xs: 'avatar-xs',
  sm: 'avatar-sm',
  md: 'avatar-md',
  lg: 'avatar-lg',
  xl: 'avatar-xl',
  '2xl': 'avatar-2xl',
  '3xl': 'avatar-3xl',
  '4xl': 'avatar-4xl',
  '5xl': 'avatar-5xl'
} as const;

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt = '',
      fallback,
      size = 'md',
      shape = 'circle',
      status,
      styleVars,
      className = '',
      ...props
    },
    ref
  ) => {
    const sizeClass = sizeClasses[size];
    const shapeClass = shape === 'square' ? 'rounded-lg' : 'rounded-full';
    const combinedClassName = ['avatar', sizeClass, shapeClass, className].filter(Boolean).join(' ');

    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    const statusColors = {
      online: 'var(--color-success-main)',
      offline: 'var(--color-neutral-400)',
      busy: 'var(--color-error-main)',
      away: 'var(--color-warning-main)'
    };

    const statusStyle: React.CSSProperties = status
      ? {
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '25%',
          height: '25%',
          minWidth: '0.5rem',
          minHeight: '0.5rem',
          backgroundColor: statusColors[status],
          border: '2px solid var(--bg-elevated)',
          borderRadius: '50%'
        }
      : {};

    return (
      <div
        ref={ref}
        className={combinedClassName}
        style={{ ...style, position: 'relative', display: 'inline-flex' }}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            className="avatar-image w-full h-full"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="avatar-fallback w-full h-full" aria-hidden="true">
            {fallback}
          </div>
        )}
        {status && (
          <span className="sr-only">Estado: {status}</span>
        )}
        {status && (
          <div style={statusStyle} aria-hidden="true" />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

/** Avatar group for stacking multiple avatars */
export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Maximum number of avatars to show */
  max?: number;
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ max = 5, size = 'md', styleVars, className = '', children, ...props }, ref) => {
    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    const childrenArray = React.Children.toArray(children);
    const visibleChildren = childrenArray.slice(0, max);
    const remainingCount = childrenArray.length - max;

    return (
      <div
        ref={ref}
        className={`flex -space-x-2 ${className}`}
        style={style}
        role="group"
        aria-label={`${childrenArray.length} avatares`}
        {...props}
      >
        {visibleChildren.map((child, index) =>
          React.isValidElement(child) ? (
            React.cloneElement(child as React.ReactElement<any>, {
              key: child.key || index,
              size,
              style: {
                ...(child.props.style as React.CSSProperties),
                zIndex: visibleChildren.length - index
              }
            })
          ) : (
            <span key={index}>{child}</span>
          )
        )}
        {remainingCount > 0 && (
          <div
            className={`avatar ${sizeClasses[size]} bg-neutral-100 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-600`}
            style={{ zIndex: 0 }}
            aria-label={`${remainingCount} más`}
          >
            <span className="avatar-fallback w-full h-full text-xs font-semibold text-secondary">
              +{remainingCount}
            </span>
          </div>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = 'AvatarGroup';