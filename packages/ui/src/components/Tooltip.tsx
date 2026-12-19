/**
 * Tooltip Component - Neo-Brutalism Design System
 */

import React, { useState, useRef, useEffect, type ReactNode } from 'react';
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

export function Tooltip({
  content,
  children,
  position = 'top',
  delay = 200,
  styleVars
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const triggerRef = useRef<HTMLElement>(null);

  const show = () => {
    timeoutRef.current = setTimeout(() => setVisible(true), delay);
  };

  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const positionStyles: Record<string, React.CSSProperties> = {
    top: {
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%) translateY(-4px)',
    },
    bottom: {
      top: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%) translateY(4px)',
    },
    left: {
      right: 'calc(100% + 8px)',
      top: '50%',
      transform: 'translateY(-50%) translateX(-4px)',
    },
    right: {
      left: 'calc(100% + 8px)',
      top: '50%',
      transform: 'translateY(-50%) translateX(4px)',
    }
  };

  const style: React.CSSProperties = {
    ...positionStyles[position],
    ...(styleVars as React.CSSProperties)
  };

  const child = React.Children.only(children) as React.ReactElement;
  const childProps = child.props as Record<string, unknown>;

  return (
    <span
      ref={triggerRef}
      className="tooltip relative inline-flex"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      {...childProps}
    >
      {child}
      {visible && (
        <div
          className="tooltip-content"
          style={style}
          role="tooltip"
          aria-hidden={!visible}
        >
          {content}
          <div
            className="absolute"
            style={{
              width: 0,
              height: 0,
              border: '4px solid transparent',
              ...getArrowStyle(position)
            }}
            aria-hidden="true"
          />
        </div>
      )}
    </span>
  );
}

function getArrowStyle(position: string): Record<string, string | number> {
  switch (position) {
    case 'top':
      return {
        top: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        borderTopColor: 'var(--text-primary)',
        borderRightColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: 'transparent',
      };
    case 'bottom':
      return {
        bottom: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        borderTopColor: 'transparent',
        borderRightColor: 'transparent',
        borderBottomColor: 'var(--text-primary)',
        borderLeftColor: 'transparent',
      };
    case 'left':
      return {
        right: '100%',
        top: '50%',
        transform: 'translateY(-50%)',
        borderTopColor: 'transparent',
        borderRightColor: 'var(--text-primary)',
        borderBottomColor: 'transparent',
        borderLeftColor: 'transparent',
      };
    case 'right':
      return {
        left: '100%',
        top: '50%',
        transform: 'translateY(-50%)',
        borderTopColor: 'transparent',
        borderRightColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: 'var(--text-primary)',
      };
    default:
      return {};
  }
}