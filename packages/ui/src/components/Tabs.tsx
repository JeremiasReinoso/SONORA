/**
 * Tabs Component - Neo-Brutalism Design System
 */

import React, { useState, type ReactNode, type HTMLAttributes } from 'react';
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

export function Tabs({
  items,
  defaultActive,
  activeTab: controlledActive,
  onChange,
  variant = 'line',
  styleVars,
  className = '',
  ...props
}: TabsProps) {
  const isControlled = controlledActive !== undefined;
  const [uncontrolledActive, setUncontrolledActive] = useState(defaultActive || items[0]?.id || '');

  const activeTab = isControlled ? controlledActive : uncontrolledActive;

  const handleTabClick = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (item?.disabled) return;

    if (!isControlled) {
      setUncontrolledActive(id);
    }
    onChange?.(id);
  };

  const variantClasses = {
    line: '',
    enclosed: 'border border-neutral-300 dark:border-neutral-700 rounded-lg',
    soft: 'bg-neutral-100 dark:bg-neutral-800 rounded-lg p-1'
  };

  const style: React.CSSProperties = styleVars ? { ...styleVars as React.CSSProperties } : {};

  return (
    <div className={className} style={style} {...props}>
      <div
        className={`tabs ${variantClasses[variant]}`}
        role="tablist"
        aria-orientation="horizontal"
      >
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={activeTab === item.id}
            aria-controls={`panel-${item.id}`}
            tabIndex={activeTab === item.id ? 0 : -1}
            disabled={item.disabled}
            className={`tab ${activeTab === item.id ? 'active' : ''} ${item.disabled ? 'opacity-50' : ''}`}
            onClick={() => handleTabClick(item.id)}
          >
            {item.icon && <span className="inline-flex items-center justify-center w-4 h-4 mr-2" aria-hidden="true">{item.icon}</span>}
            {item.label}
            {item.badge !== undefined && (
              <span className="badge badge-primary ml-2 text-xs">{item.badge}</span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {items.map((item) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`panel-${item.id}`}
            aria-labelledby={`tab-${item.id}`}
            hidden={activeTab !== item.id}
            className={activeTab === item.id ? '' : 'hidden'}
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}