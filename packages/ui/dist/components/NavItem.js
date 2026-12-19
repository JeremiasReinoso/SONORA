import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Navigation Item Component - Neo-Brutalism Design System
 */
import { forwardRef } from 'react';
export const NavItem = forwardRef(({ section, icon, label, active = false, badge, onClick, collapsed = false, styleVars, ...props }, ref) => {
    const style = styleVars ? { ...styleVars } : {};
    return (_jsxs("button", { ref: ref, type: "button", className: `nav-item ${active ? 'active' : ''} ${collapsed ? 'justify-center px-3' : ''}`, onClick: onClick, "aria-current": active ? 'page' : undefined, "aria-label": collapsed ? label : undefined, ...props, children: [_jsx("span", { className: "nav-item-icon flex-shrink-0", "aria-hidden": "true", children: icon }), !collapsed && (_jsxs(_Fragment, { children: [_jsx("span", { className: "flex-1 truncate", children: label }), badge !== undefined && badge > 0 && (_jsx("span", { className: "badge badge-primary badge-sm ml-auto", children: badge > 99 ? '99+' : badge }))] }))] }));
});
NavItem.displayName = 'NavItem';
//# sourceMappingURL=NavItem.js.map