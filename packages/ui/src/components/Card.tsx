/**
 * Card Component - Neo-Brutalism Design System
 */

import React, { type HTMLAttributes, type ReactNode, type ForwardedRef } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual variant */
  variant?: 'elevated' | 'flat' | 'outlined';
  /** Interactive (clickable) card */
  interactive?: boolean;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'elevated',
      interactive = false,
      styleVars,
      className = '',
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      elevated: '',
      flat: 'card-flat',
      outlined: 'card-outlined'
    };

    const interactiveClasses = interactive ? 'card-interactive' : '';

    const combinedClassName = ['card', variantClasses[variant], interactiveClasses, className]
      .filter(Boolean)
      .join(' ');

    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(e);
    };

    return (
      <div
        ref={ref}
        className={combinedClassName}
        style={style}
        onClick={handleClick}
        tabIndex={interactive ? 0 : undefined}
        role={interactive ? 'button' : undefined}
        onKeyDown={(e) => {
          if (interactive && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
          }
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/** Card header */
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Title */
  title?: string;
  /** Subtitle */
  subtitle?: string;
  /** Action element */
  action?: ReactNode;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  (
    { title, subtitle, action, styleVars, className = '', children, ...props },
    ref
  ) => {
    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    return (
      <div ref={ref} className={`flex items-start justify-between gap-4 mb-4 ${className}`} style={style} {...props}>
        <div className="flex-1 min-w-0">
          {title && (
            <h3 className="text-lg font-bold text-primary truncate">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-secondary mt-1">{subtitle}</p>
          )}
          {children}
        </div>
        {action && (
          <div className="flex-shrink-0">{action}</div>
        )}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

/** Card content */
export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  styleVars?: Record<CSSCustomProperty, string>;
}

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ styleVars, className = '', children, ...props }, ref) => {
    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    return (
      <div ref={ref} className={className} style={style} {...props}>
        {children}
      </div>
    );
  }
);

CardContent.displayName = 'CardContent';

/** Card footer */
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  styleVars?: Record<CSSCustomProperty, string>;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ styleVars, className = '', children, ...props }, ref) => {
    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    return (
      <div
        ref={ref}
        className={`flex items-center justify-end gap-3 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700 ${className}`}
        style={style}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = 'CardFooter';

/** Media card for album/artist/playlist display */
export interface MediaCardProps {
  /** Cover image */
  image: string;
  /** Title */
  title: string;
  /** Subtitle (artist, type, etc.) */
  subtitle?: string;
  /** Badge text */
  badge?: string;
  /** Play button callback */
  onPlay?: () => void;
  /** Click handler */
  onClick?: () => void;
  /** Aspect ratio */
  aspectRatio?: 'square' | 'rectangle';
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const MediaCard = ({
  image,
  title,
  subtitle,
  badge,
  onPlay,
  onClick,
  aspectRatio = 'square',
  styleVars
}: MediaCardProps) => {
  const style: React.CSSProperties = {
    ...(styleVars as React.CSSProperties),
    aspectRatio: aspectRatio === 'square' ? '1 / 1' : '4 / 3'
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onClick && !e.currentTarget.querySelector('button:hover')) {
      onClick();
    }
  };

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlay?.();
  };

  return (
    <Card
      variant="elevated"
      interactive={Boolean(onClick || onPlay)}
      onClick={handleClick}
      styleVars={styleVars}
    >
      <div className="relative" style={style}>
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover rounded-t-lg"
          loading="lazy"
        />
        {badge && (
          <span className="absolute top-2 left-2 badge badge-primary">{badge}</span>
        )}
        {onPlay && (
          <button
            className="btn btn-primary absolute bottom-2 right-2 opacity-0 translate-y-2 transition-all duration-fast hover:opacity-100 hover:translate-y-0 group-hover:opacity-100 group-hover:translate-y-0"
            onClick={handlePlayClick}
            aria-label={`Reproducir ${title}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>
        )}
      </div>
      <div className="mt-3 min-h-0">
        <h4 className="font-semibold text-primary truncate">{title}</h4>
        {subtitle && <p className="text-sm text-secondary truncate mt-1">{subtitle}</p>}
      </div>
    </Card>
  );
};