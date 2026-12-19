/**
 * Progress & Slider Components - Neo-Brutalism Design System
 */
import React, { type HTMLAttributes } from 'react';
import type { CSSCustomProperty, TimeSeconds } from '@sonora/shared';
export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
    /** Progress value (0-1) */
    value: number;
    /** Buffered value (0-1) */
    buffered?: number;
    /** Show time labels */
    showTime?: boolean;
    /** Current time in seconds */
    currentTime?: TimeSeconds;
    /** Total duration in seconds */
    duration?: TimeSeconds;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const Progress: React.ForwardRefExoticComponent<ProgressProps & React.RefAttributes<HTMLDivElement>>;
export interface SliderProps extends Omit<HTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange' | 'disabled'> {
    /** Current value (0-1) */
    value: number;
    /** Value change handler */
    onChange: (value: number) => void;
    /** Min value */
    min?: number;
    /** Max value */
    max?: number;
    /** Step */
    step?: number;
    /** Disabled state */
    disabled?: boolean;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare const Slider: React.ForwardRefExoticComponent<SliderProps & React.RefAttributes<HTMLInputElement>>;
/** Volume slider - compact horizontal */
export interface VolumeSliderProps extends Omit<SliderProps, 'styleVars'> {
    /** Muted state */
    muted?: boolean;
    /** On mute toggle */
    onMuteToggle?: () => void;
    /** Custom CSS variables */
    styleVars?: Record<CSSCustomProperty, string>;
}
export declare function VolumeSlider({ muted, onMuteToggle, ...props }: VolumeSliderProps): React.JSX.Element;
//# sourceMappingURL=Progress.d.ts.map