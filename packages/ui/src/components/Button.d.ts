/**
 * Button Component - Neo-Brutalism Design System
 */
import React, { type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Visual variant */
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    /** Size variant */
    size?: 'sm' | 'default' | 'lg' | 'xl';
    /** Full width */
    fullWidth?: boolean;
    /** Left icon */
    leftIcon?: ReactNode;
    /** Right icon */
    rightIcon?: ReactNode;
    /** Loading state */
    loading?: boolean;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
    /** Render as a different element (e.g., Link) */
    asChild?: boolean;
}
/** Button component with Neo-Brutalism styling */
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
/** Icon-only button variant */
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Icon to display */
    icon: ReactNode;
    /** Size variant */
    size?: 'sm' | 'default' | 'lg';
    /** Visual variant */
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    /** Aria label (required for accessibility) */
    'aria-label': string;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const IconButton: React.ForwardRefExoticComponent<IconButtonProps & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=Button.d.ts.map