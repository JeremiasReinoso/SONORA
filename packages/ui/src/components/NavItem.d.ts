/**
 * Navigation Item Component - Neo-Brutalism Design System
 */
import React, { type ReactNode } from 'react';
import type { CSSCustomProperty, NavSection } from '@sonora/shared';
export interface NavItemProps {
    /** Section identifier */
    section: NavSection;
    /** Icon */
    icon: ReactNode;
    /** Label */
    label: string;
    /** Active state */
    active?: boolean;
    /** Badge count */
    badge?: number;
    /** Click handler */
    onClick?: () => void;
    /** Collapsed state (sidebar collapsed) */
    collapsed?: boolean;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const NavItem: React.ForwardRefExoticComponent<NavItemProps & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=NavItem.d.ts.map