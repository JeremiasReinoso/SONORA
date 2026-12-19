/**
 * Empty State Component - Neo-Brutalism Design System
 */
import React, { type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface EmptyStateProps {
    /** Icon */
    icon?: ReactNode;
    /** Title */
    title: string;
    /** Message */
    message?: string;
    /** Action button */
    action?: {
        label: string;
        onClick: () => void;
        variant?: 'primary' | 'secondary';
    };
    /** Secondary action */
    secondaryAction?: {
        label: string;
        onClick: () => void;
    };
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
    /** Additional class name */
    className?: string;
}
export declare function EmptyState({ icon, title, message, action, secondaryAction, styleVars, className }: EmptyStateProps): React.JSX.Element;
/** Predefined empty states */
export declare const EmptyStates: {
    library: () => React.JSX.Element;
    playlist: () => React.JSX.Element;
    favorites: () => React.JSX.Element;
    search: (query: string) => React.JSX.Element;
    offline: () => React.JSX.Element;
};
//# sourceMappingURL=EmptyState.d.ts.map