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
            '--tooltip-arrow-top': '100%',
            '--tooltip-arrow-left': '50%',
            '--tooltip-arrow-transform': 'translateX(-50%)',
            '--tooltip-arrow-border-top': 'var(--text-primary)',
            '--tooltip-arrow-border-right': 'transparent',
            '--tooltip-arrow-border-bottom': 'transparent',
            '--tooltip-arrow-border-left': 'transparent'
        },
        bottom: {
            top: 'calc(100% + 8px)',
            left: '50%',
            transform: 'translateX(-50%) translateY(4px)',
            '--tooltip-arrow-bottom': '100%',
            '--tooltip-arrow-left': '50%',
            '--tooltip-arrow-transform': 'translateX(-50%)',
            '--tooltip-arrow-border-top': 'transparent',
            '--tooltip-arrow-border-right': 'transparent',
            '--tooltip-arrow-border-bottom': 'var(--text-primary)',
            '--tooltip-arrow-border-left': 'transparent'
        },
        left: {
            right: 'calc(100% + 8px)',
            top: '50%',
            transform: 'translateY(-50%) translateX(-4px)',
            '--tooltip-arrow-right': '100%',
            '--tooltip-arrow-top': '50%',
            '--tooltip-arrow-transform': 'translateY(-50%)',
            '--tooltip-arrow-border-top': 'transparent',
            '--tooltip-arrow-border-right': 'var(--text-primary)',
            '--tooltip-arrow-border-bottom': 'transparent',
            '--tooltip-arrow-border-left': 'transparent'
        },
        right: {
            left: 'calc(100% + 8px)',
            top: '50%',
            transform: 'translateY(-50%) translateX(4px)',
            '--tooltip-arrow-left': '100%',
            '--tooltip-arrow-top': '50%',
            '--tooltip-arrow-transform': 'translateY(-50%)',
            '--tooltip-arrow-border-top': 'transparent',
            '--tooltip-arrow-border-right': 'transparent',
            '--tooltip-arrow-border-bottom': 'transparent',
            '--tooltip-arrow-border-left': 'var(--text-primary)'
        }
    };
    const style = {
        ...positionStyles[position],
        ...styleVars
    };
    const child = React.Children.only(children);
    const childProps = child.props;
    return (_jsxs("span", { ref: triggerRef, className: "tooltip relative inline-flex", onMouseEnter: show, onMouseLeave: hide, onFocus: show, onBlur: hide, ...childProps, children: [child, visible && (_jsxs("div", { className: "tooltip-content", style: style, role: "tooltip", "aria-hidden": "!visible", children: [content, _jsx("div", { className: "absolute", style: {
                            width: 0,
                            height: 0,
                            border: '4px solid transparent',
                            top: 'var(--tooltip-arrow-top)',
                            bottom: 'var(--tooltip-arrow-bottom)',
                            left: 'var(--tooltip-arrow-left)',
                            right: 'var(--tooltip-arrow-right)',
                            transform: 'var(--tooltip-arrow-transform)',
                            borderTopColor: 'var(--tooltip-arrow-border-top)',
                            borderRightColor: 'var(--tooltip-arrow-border-right)',
                            borderBottomColor: 'var(--tooltip-arrow-border-bottom)',
                            borderLeftColor: 'var(--tooltip-arrow-border-left)'
                        }, "aria-hidden": "true" })] }))] }));
}
//# sourceMappingURL=Tooltip.js.map