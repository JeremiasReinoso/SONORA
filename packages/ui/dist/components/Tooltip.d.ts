/**
 * Tooltip Component - Neo-Brutalism Design System
 */
import React, { type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface TooltipProps {
    /** Content to show in tooltip */
    content: ReactNode;
    /** Trigger element */
    children: ReactNode;
    /** Position */
    position?: 'top' | 'bottom' | 'left' | 'right';
    /** Delay before showing (ms) */
    delay?: number;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare function Tooltip({ content, children, position, delay, styleVars }: TooltipProps): React.JSX.Element;
//# sourceMappingURL=Tooltip.d.ts.map