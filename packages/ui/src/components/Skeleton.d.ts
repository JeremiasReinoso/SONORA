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
export declare function Skeleton({ variant, width, height, styleVars, className, ...props }: SkeletonProps): React.JSX.Element;
/** Skeleton for media card (album, playlist, artist) */
export interface MediaCardSkeletonProps {
    /** Aspect ratio */
    aspectRatio?: 'square' | 'rectangle';
    /** Show title skeleton */
    showTitle?: boolean;
    /** Show subtitle skeleton */
    showSubtitle?: boolean;
}
export declare function MediaCardSkeleton({ aspectRatio, showTitle, showSubtitle }: MediaCardSkeletonProps): React.JSX.Element;
/** Skeleton for track row */
export declare function TrackRowSkeleton(): React.JSX.Element;
/** Skeleton for sidebar */
export declare function SidebarSkeleton({ collapsed }: {
    collapsed?: boolean;
}): React.JSX.Element;
/** Skeleton for player */
export declare function PlayerSkeleton(): React.JSX.Element;
//# sourceMappingURL=Skeleton.d.ts.map