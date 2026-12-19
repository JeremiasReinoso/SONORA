/**
 * Badge Component - Neo-Brutalism Design System
 */
import React, { type HTMLAttributes } from 'react';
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
export declare const Badge: React.ForwardRefExoticComponent<BadgeProps & React.RefAttributes<HTMLSpanElement>>;
//# sourceMappingURL=Badge.d.ts.map