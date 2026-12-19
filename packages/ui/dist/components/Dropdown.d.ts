/**
 * Dropdown Component - Neo-Brutalism Design System
 */
import React, { type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface DropdownItem {
    /** Unique identifier */
    id: string;
    /** Label text */
    label: string;
    /** Icon */
    icon?: ReactNode;
    /** Disabled state */
    disabled?: boolean;
    /** Danger variant */
    danger?: boolean;
    /** Click handler */
    onClick?: () => void;
}
export interface DropdownProps {
    /** Trigger element */
    trigger: ReactNode;
    /** Menu items */
    items: DropdownItem[];
    /** Alignment */
    align?: 'left' | 'right';
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
    /** Class name for trigger */
    triggerClassName?: string;
}
export declare function Dropdown({ trigger, items, align, styleVars, triggerClassName }: DropdownProps): React.JSX.Element;
/** Divider item for dropdown */
export declare const DropdownDivider: React.FC;
//# sourceMappingURL=Dropdown.d.ts.map