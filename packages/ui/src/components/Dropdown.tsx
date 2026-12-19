/**
 * Dropdown Component - Neo-Brutalism Design System
 */

import React, { useState, useRef, useEffect, type ReactNode, type MouseEvent } from 'react';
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

export function Dropdown({
  trigger,
  items,
  align = 'right',
  styleVars,
  triggerClassName = ''
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside as EventListener);
    return () => document.removeEventListener('mousedown', handleClickOutside as EventListener);
  }, []);

  const handleItemClick = (item: DropdownItem) => {
    item.onClick?.();
    if (!item.disabled) {
      setOpen(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const style: React.CSSProperties = {
    ...(styleVars as React.CSSProperties),
    [align === 'left' ? 'left' : 'right']: 0
  };

  return (
    <div
      ref={dropdownRef}
      className="dropdown relative inline-flex"
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`btn btn-ghost ${triggerClassName}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {trigger}
      </button>

      <div
        className={`dropdown-menu ${open ? 'open' : ''}`}
        style={style}
        role="menu"
        aria-orientation="vertical"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`dropdown-item ${item.danger ? 'text-error' : ''} ${item.disabled ? 'opacity-50' : ''}`}
            disabled={item.disabled}
            onClick={() => handleItemClick(item)}
            role="menuitem"
            aria-disabled={item.disabled}
          >
            {item.icon && <span className="flex-shrink-0 w-4 h-4" aria-hidden="true">{item.icon}</span>}
            <span className="truncate">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Divider item for dropdown */
export const DropdownDivider: React.FC = () => (
  <hr className="dropdown-divider" role="separator" aria-orientation="horizontal" />
);