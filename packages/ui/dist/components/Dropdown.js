import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Dropdown Component - Neo-Brutalism Design System
 */
import { useState, useRef, useEffect } from 'react';
export function Dropdown({ trigger, items, align = 'right', styleVars, triggerClassName = '' }) {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);
    const triggerRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    const handleItemClick = (item) => {
        item.onClick?.();
        if (!item.disabled) {
            setOpen(false);
        }
    };
    const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
            setOpen(false);
            triggerRef.current?.focus();
        }
    };
    const style = {
        ...styleVars,
        [align === 'left' ? 'left' : 'right']: 0
    };
    return (_jsxs("div", { ref: dropdownRef, className: "dropdown relative inline-flex", onKeyDown: handleKeyDown, children: [_jsx("button", { ref: triggerRef, type: "button", className: `btn btn-ghost ${triggerClassName}`, onClick: () => setOpen(!open), "aria-expanded": open, "aria-haspopup": "menu", children: trigger }), _jsx("div", { className: `dropdown-menu ${open ? 'open' : ''}`, style: style, role: "menu", "aria-orientation": "vertical", children: items.map((item) => (_jsxs("button", { type: "button", className: `dropdown-item ${item.danger ? 'text-error' : ''} ${item.disabled ? 'opacity-50' : ''}`, disabled: item.disabled, onClick: () => handleItemClick(item), role: "menuitem", "aria-disabled": item.disabled, children: [item.icon && _jsx("span", { className: "flex-shrink-0 w-4 h-4", "aria-hidden": "true", children: item.icon }), _jsx("span", { className: "truncate", children: item.label })] }, item.id))) })] }));
}
/** Divider item for dropdown */
export const DropdownDivider = () => (_jsx("hr", { className: "dropdown-divider", role: "separator", "aria-orientation": "horizontal" }));
//# sourceMappingURL=Dropdown.js.map