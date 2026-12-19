/**
 * Skeleton Loading Components - Neo-Brutalism Design System
 */

import React, { type HTMLAttributes } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Variant */
  variant?: 'text' | 'circular' | 'rectangular' | 'card' | 'square';
  /** Width */
  width?: string | number;
  /** Height */
  height?: string | number;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  styleVars,
  className = '',
  ...props
}: SkeletonProps) {
  const style: React.CSSProperties = {
    ...(styleVars as React.CSSProperties),
    width,
    height
  };

  const variantClasses = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-md',
    card: 'rounded-lg',
    square: 'rounded-md'
  };

  const combinedClassName = ['skeleton', variantClasses[variant], className].filter(Boolean).join(' ');

  return <div className={combinedClassName} style={style} {...props} />;
}

/** Skeleton for media card (album, playlist, artist) */
export interface MediaCardSkeletonProps {
  /** Aspect ratio */
  aspectRatio?: 'square' | 'rectangle';
  /** Show title skeleton */
  showTitle?: boolean;
  /** Show subtitle skeleton */
  showSubtitle?: boolean;
}

export function MediaCardSkeleton({
  aspectRatio = 'square',
  showTitle = true,
  showSubtitle = true
}: MediaCardSkeletonProps) {
  return (
    <div className="card card-skeleton group" style={{ aspectRatio: aspectRatio === 'square' ? '1 / 1' : '4 / 3' }}>
      <Skeleton variant="rectangular" className="w-full h-full rounded-t-lg" />
      {showTitle && <Skeleton variant="text" className="mt-3 w-3/4" />}
      {showSubtitle && <Skeleton variant="text" className="mt-1 w-1/2" />}
    </div>
  );
}

/** Skeleton for track row */
export function TrackRowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-2">
      <Skeleton variant="square" className="w-10 h-10 rounded" style={{ width: '2.5rem', height: '2.5rem' }} />
      <div className="flex-1 min-w-0 space-y-1">
        <Skeleton variant="text" className="w-3/4" />
        <Skeleton variant="text" className="w-1/2" />
      </div>
      <Skeleton variant="text" className="w-16" />
    </div>
  );
}

/** Skeleton for sidebar */
export function SidebarSkeleton({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex flex-col h-full">
      <div className="h-16 border-b border-neutral-300 dark:border-neutral-700" />
      <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Navegación principal">
        {Array.from({ length: 9 }).map((_, i) => (
          <Skeleton
            key={i}
            variant="rectangular"
            className={collapsed ? 'w-10 h-10 mx-auto' : 'w-full h-10'}
            style={{ height: '2.75rem' }}
          />
        ))}
      </nav>
      <div className="border-t border-neutral-300 dark:border-neutral-700 p-3 space-y-3">
        <Skeleton variant="rectangular" className={collapsed ? 'w-10 h-10 mx-auto' : 'w-full h-10'} />
        <Skeleton variant="circular" className={collapsed ? 'w-10 h-10 mx-auto' : 'w-10 h-10'} style={{ width: '2.5rem', height: '2.5rem' }} />
      </div>
    </div>
  );
}

/** Skeleton for player */
export function PlayerSkeleton() {
  return (
    <div className="player-skeleton flex items-center gap-4 p-4 h-full">
      <Skeleton variant="square" className="w-14 h-14 rounded" style={{ width: '3.5rem', height: '3.5rem' }} />
      <div className="flex-1 min-w-0 space-y-2">
        <Skeleton variant="text" className="w-1/3" />
        <Skeleton variant="text" className="w-1/4" />
        <Skeleton variant="rectangular" className="w-full h-1" />
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="rectangular" className="w-6 h-6 rounded" />
          ))}
        </div>
        <Skeleton variant="rectangular" className="w-24 h-1" />
      </div>
    </div>
  );
}