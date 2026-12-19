/**
 * Progress & Slider Components - Neo-Brutalism Design System
 */

import React, { forwardRef, useRef, useCallback, type HTMLAttributes, type ReactNode } from 'react';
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

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value = 0,
      buffered = 0,
      showTime = false,
      currentTime = 0 as TimeSeconds,
      duration = 0 as TimeSeconds,
      styleVars,
      className = '',
      ...props
    },
    ref
  ) => {
    const clampedValue = Math.max(0, Math.min(1, value));
    const clampedBuffered = Math.max(0, Math.min(1, buffered));

    const style: React.CSSProperties = {
      ...(styleVars as React.CSSProperties),
      '--progress-value': `${clampedValue * 100}%`,
      '--progress-buffered': `${clampedBuffered * 100}%`
    } as React.CSSProperties;

    const formatTime = (seconds: TimeSeconds): string => {
      const total = Math.floor(seconds);
      const mins = Math.floor(total / 60);
      const secs = total % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
      <div
        ref={ref}
        className={`progress ${className}`}
        style={style}
        role="slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clampedValue * 100)}
        aria-label="Progreso de reproducción"
        {...props}
      >
        <div className="progress-bar-buffered" style={{ width: `${clampedBuffered * 100}%` }} />
        <div className="progress-bar" style={{ width: `${clampedValue * 100}%` }} />
        {showTime && (
          <div className="flex justify-between mt-1 text-xs text-secondary font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        )}
      </div>
    );
  }
);

Progress.displayName = 'Progress';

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

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      value = 0,
      onChange,
      min = 0,
      max = 1,
      step = 0.01,
      disabled,
      styleVars,
      className = '',
      ...props
    },
    ref
  ) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleChange = useCallback(
      (event: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = parseFloat(event.target.value);
        onChange(Math.max(min, Math.max(max, newValue)));
      },
      [onChange, min, max]
    );

    const handleMouseDown = useCallback(
      (event: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) return;
        const track = trackRef.current;
        if (!track) return;

        const rect = track.getBoundingClientRect();
        const percentage = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const newValue = min + percentage * (max - min);
        onChange(newValue);
      },
      [disabled, min, max, onChange]
    );

    const handleKeyDown = useCallback(
      (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (disabled) return;
        let newValue = value;
        const stepValue = step;

        switch (event.key) {
          case 'ArrowRight':
          case 'ArrowUp':
            event.preventDefault();
            newValue = Math.min(max, value + stepValue);
            break;
          case 'ArrowLeft':
          case 'ArrowDown':
            event.preventDefault();
            newValue = Math.max(min, value - stepValue);
            break;
          case 'Home':
            event.preventDefault();
            newValue = min;
            break;
          case 'End':
            event.preventDefault();
            newValue = max;
            break;
          default:
            return;
        }
        onChange(newValue);
      },
      [disabled, value, min, max, step, onChange]
    );

    const style: React.CSSProperties = {
      ...(styleVars as React.CSSProperties),
      '--slider-value': `${((value - min) / (max - min)) * 100}%`
    } as React.CSSProperties;

    const percentage = ((value - min) / (max - min)) * 100;

    return (
      <div
        ref={trackRef}
        className="relative"
        onMouseDown={handleMouseDown}
        style={style}
      >
        <input
          ref={inputRef}
          type="range"
          className="slider"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-label={props['aria-label'] || 'Control deslizante'}
          {...props}
        />
        <div
          className="progress-bar"
          style={{ width: `${percentage}%` }}
          aria-hidden="true"
        />
      </div>
    );
  }
);

Slider.displayName = 'Slider';

/** Volume slider - compact horizontal */
export interface VolumeSliderProps extends Omit<SliderProps, 'styleVars'> {
  /** Muted state */
  muted?: boolean;
  /** On mute toggle */
  onMuteToggle?: () => void;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export function VolumeSlider({ muted = false, onMuteToggle, ...props }: VolumeSliderProps) {
  return (
    <div className="flex items-center gap-2">
      {onMuteToggle && (
        <button
          className="btn btn-ghost btn-sm p-1"
          onClick={onMuteToggle}
          aria-label={muted ? 'Activar sonido' : 'Silenciar'}
          aria-pressed={muted}
        >
          {muted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          )}
        </button>
      )}
      <Slider
        {...props}
        min={0}
        max={1}
        step={0.05}
        styleVars={{
          ...props.styleVars,
          width: '6rem',
          maxWidth: '8rem'
        } as Record<CSSCustomProperty, string>}
      />
    </div>
  );
}