/**
 * Avatar Component - Neo-Brutalism Design System
 */
import React, { type HTMLAttributes, type ReactNode } from 'react';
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
export declare const Avatar: React.ForwardRefExoticComponent<AvatarProps & React.RefAttributes<HTMLDivElement>>;
/** Avatar group for stacking multiple avatars */
export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
    /** Maximum number of avatars to show */
    max?: number;
    /** Size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const AvatarGroup: React.ForwardRefExoticComponent<AvatarGroupProps & React.RefAttributes<HTMLDivElement>>;
//# sourceMappingURL=Avatar.d.ts.map