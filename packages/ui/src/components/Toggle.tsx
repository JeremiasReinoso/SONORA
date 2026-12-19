/**
 * Toggle Component - Neo-Brutalism Design System
 */

import React, { forwardRef, type HTMLAttributes } from 'react';
import type { CSSCustomProperty } from '@sonora/shared';

export interface ToggleProps extends HTMLAttributes<HTMLInputElement> {
  /** Checked state */
  checked?: boolean;
  /** Default checked state (uncontrolled) */
  defaultChecked?: boolean;
  /** Custom CSS variables */
  styleVars?: Record<CSSCustomProperty, string>;
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      checked,
      defaultChecked,
      disabled,
      styleVars,
      className = '',
      ...props
    },
    ref
  ) => {
    const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

    return (
      <label className={`toggle ${className}`} style={style}>
        <input
          ref={ref}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          className="toggle-input"
          {...props}
        />
        <span className="toggle-thumb" aria-hidden="true" />
      </label>
    );
  }
);

Toggle.displayName = 'Toggle';