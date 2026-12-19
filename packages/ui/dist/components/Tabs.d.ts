/**
 * Tabs Component - Neo-Brutalism Design System
 */
import React, { type ReactNode, type HTMLAttributes } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface TabItem {
    /** Unique identifier */
    id: string;
    /** Tab label */
    label: string;
    /** Tab content */
    content: ReactNode;
    /** Disabled state */
    disabled?: boolean;
    /** Icon */
    icon?: ReactNode;
    /** Badge */
    badge?: string | number;
}
export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** Tab items */
    items: TabItem[];
    /** Default active tab */
    defaultActive?: string;
    /** Controlled active tab */
    activeTab?: string;
    /** Tab change handler */
    onChange?: (id: string) => void;
    /** Variant */
    variant?: 'line' | 'enclosed' | 'soft';
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare function Tabs({ items, defaultActive, activeTab: controlledActive, onChange, variant, styleVars, className, ...props }: TabsProps): React.JSX.Element;
//# sourceMappingURL=Tabs.d.ts.map