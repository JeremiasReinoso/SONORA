/**
 * Card Component - Neo-Brutalism Design System
 */
import React, { type HTMLAttributes, type ReactNode } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    /** Visual variant */
    variant?: 'elevated' | 'flat' | 'outlined';
    /** Interactive (clickable) card */
    interactive?: boolean;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const Card: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLDivElement>>;
/** Card header */
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
    /** Title */
    title?: string;
    /** Subtitle */
    subtitle?: string;
    /** Action element */
    action?: ReactNode;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const CardHeader: React.ForwardRefExoticComponent<CardHeaderProps & React.RefAttributes<HTMLDivElement>>;
/** Card content */
export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const CardContent: React.ForwardRefExoticComponent<CardContentProps & React.RefAttributes<HTMLDivElement>>;
/** Card footer */
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const CardFooter: React.ForwardRefExoticComponent<CardFooterProps & React.RefAttributes<HTMLDivElement>>;
/** Media card for album/artist/playlist display */
export interface MediaCardProps {
    /** Cover image */
    image: string;
    /** Title */
    title: string;
    /** Subtitle (artist, type, etc.) */
    subtitle?: string;
    /** Badge text */
    badge?: string;
    /** Play button callback */
    onPlay?: () => void;
    /** Click handler */
    onClick?: () => void;
    /** Aspect ratio */
    aspectRatio?: 'square' | 'rectangle';
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const MediaCard: ({ image, title, subtitle, badge, onPlay, onClick, aspectRatio, styleVars }: MediaCardProps) => React.JSX.Element;
//# sourceMappingURL=Card.d.ts.map