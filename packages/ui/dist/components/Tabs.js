import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Tabs Component - Neo-Brutalism Design System
 */
import { useState } from 'react';
export function Tabs({ items, defaultActive, activeTab: controlledActive, onChange, variant = 'line', styleVars, className = '', ...props }) {
    const isControlled = controlledActive !== undefined;
    const [uncontrolledActive, setUncontrolledActive] = useState(defaultActive || items[0]?.id || '');
    const activeTab = isControlled ? controlledActive : uncontrolledActive;
    const handleTabClick = (id) => {
        const item = items.find((i) => i.id === id);
        if (item?.disabled)
            return;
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
    const style = styleVars ? { ...styleVars } : {};
    return (_jsxs("div", { className: className, style: style, ...props, children: [_jsx("div", { className: `tabs ${variantClasses[variant]}`, role: "tablist", "aria-orientation": "horizontal", children: items.map((item) => (_jsxs("button", { role: "tab", id: `tab-${item.id}`, "aria-selected": activeTab === item.id, "aria-controls": `panel-${item.id}`, tabIndex: activeTab === item.id ? 0 : -1, disabled: item.disabled, className: `tab ${activeTab === item.id ? 'active' : ''} ${item.disabled ? 'opacity-50' : ''}`, onClick: () => handleTabClick(item.id), children: [item.icon && _jsx("span", { className: "inline-flex items-center justify-center w-4 h-4 mr-2", "aria-hidden": "true", children: item.icon }), item.label, item.badge !== undefined && (_jsx("span", { className: "badge badge-primary ml-2 text-xs", children: item.badge }))] }, item.id))) }), _jsx("div", { className: "mt-4", children: items.map((item) => (_jsx("div", { role: "tabpanel", id: `panel-${item.id}`, "aria-labelledby": `tab-${item.id}`, hidden: activeTab !== item.id, className: activeTab === item.id ? '' : 'hidden', children: item.content }, item.id))) })] }));
}
//# sourceMappingURL=Tabs.js.map