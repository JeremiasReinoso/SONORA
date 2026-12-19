import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Tooltip Component - Neo-Brutalism Design System
 */
import React, { useState, useRef, useEffect } from 'react';
export function Tooltip({ content, children, position = 'top', delay = 200, styleVars }) {
    const [visible, setVisible] = useState(false);
    const timeoutRef = useRef();
    const triggerRef = useRef(null);
    const show = () => {
        timeoutRef.current = setTimeout(() => setVisible(true), delay);
    };
    const hide = () => {
        if (timeoutRef.current)
            clearTimeout(timeoutRef.current);
        setVisible(false);
    };
    useEffect(() => {
        return () => {
            if (timeoutRef.current)
                clearTimeout(timeoutRef.current);
        };
    }, []);
    const positionStyles = {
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
    const style = {
        ...positionStyles[position],
        ...styleVars
    };
    const child = React.Children.only(children);
    const childProps = child.props;
    return (_jsxs("span", { ref: triggerRef, className: "tooltip relative inline-flex", onMouseEnter: show, onMouseLeave: hide, onFocus: show, onBlur: hide, ...childProps, children: [child, visible && (_jsxs("div", { className: "tooltip-content", style: style, role: "tooltip", "aria-hidden": !visible, children: [content, _jsx("div", { className: "absolute", style: {
                            width: 0,
                            height: 0,
                            border: '4px solid transparent',
                            ...getArrowStyle(position)
                        }, "aria-hidden": "true" })] }))] }));
}
function getArrowStyle(position) {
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
//# sourceMappingURL=Tooltip.js.map