import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Progress & Slider Components - Neo-Brutalism Design System
 */
import { forwardRef, useRef, useCallback } from 'react';
export const Progress = forwardRef(({ value = 0, buffered = 0, showTime = false, currentTime = 0, duration = 0, styleVars, className = '', ...props }, ref) => {
    const clampedValue = Math.max(0, Math.min(1, value));
    const clampedBuffered = Math.max(0, Math.min(1, buffered));
    const style = {
        ...styleVars,
        '--progress-value': `${clampedValue * 100}%`,
        '--progress-buffered': `${clampedBuffered * 100}%`
    };
    const formatTime = (seconds) => {
        const total = Math.floor(seconds);
        const mins = Math.floor(total / 60);
        const secs = total % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };
    return (_jsxs("div", { ref: ref, className: `progress ${className}`, style: style, role: "slider", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(clampedValue * 100), "aria-label": "Progreso de reproducci\u00F3n", ...props, children: [_jsx("div", { className: "progress-bar-buffered", style: { width: `${clampedBuffered * 100}%` } }), _jsx("div", { className: "progress-bar", style: { width: `${clampedValue * 100}%` } }), showTime && (_jsxs("div", { className: "flex justify-between mt-1 text-xs text-secondary font-mono", children: [_jsx("span", { children: formatTime(currentTime) }), _jsx("span", { children: formatTime(duration) })] }))] }));
});
Progress.displayName = 'Progress';
export const Slider = forwardRef(({ value = 0, onChange, min = 0, max = 1, step = 0.01, disabled, styleVars, className = '', ...props }, ref) => {
    const trackRef = useRef(null);
    const inputRef = useRef(null);
    const handleChange = useCallback((event) => {
        const newValue = parseFloat(event.target.value);
        onChange(Math.max(min, Math.max(max, newValue)));
    }, [onChange, min, max]);
    const handleMouseDown = useCallback((event) => {
        if (disabled)
            return;
        const track = trackRef.current;
        if (!track)
            return;
        const rect = track.getBoundingClientRect();
        const percentage = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const newValue = min + percentage * (max - min);
        onChange(newValue);
    }, [disabled, min, max, onChange]);
    const handleKeyDown = useCallback((event) => {
        if (disabled)
            return;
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
    }, [disabled, value, min, max, step, onChange]);
    const style = {
        ...styleVars,
        '--slider-value': `${((value - min) / (max - min)) * 100}%`
    };
    const percentage = ((value - min) / (max - min)) * 100;
    return (_jsxs("div", { ref: trackRef, className: "relative", onMouseDown: handleMouseDown, style: style, children: [_jsx("input", { ref: inputRef, type: "range", className: "slider", min: min, max: max, step: step, value: value, onChange: handleChange, onKeyDown: handleKeyDown, disabled: disabled, "aria-label": props['aria-label'] || 'Control deslizante', ...props }), _jsx("div", { className: "progress-bar", style: { width: `${percentage}%` }, "aria-hidden": "true" })] }));
});
Slider.displayName = 'Slider';
export function VolumeSlider({ muted = false, onMuteToggle, ...props }) {
    return (_jsxs("div", { className: "flex items-center gap-2", children: [onMuteToggle && (_jsx("button", { className: "btn btn-ghost btn-sm p-1", onClick: onMuteToggle, "aria-label": muted ? 'Activar sonido' : 'Silenciar', "aria-pressed": muted, children: muted ? (_jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [_jsx("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }), _jsx("line", { x1: "23", y1: "9", x2: "17", y2: "15" }), _jsx("line", { x1: "17", y1: "9", x2: "23", y2: "15" })] })) : (_jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [_jsx("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }), _jsx("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" })] })) })), _jsx(Slider, { ...props, min: 0, max: 1, step: 0.05, styleVars: {
                    ...props.styleVars,
                    width: '6rem',
                    maxWidth: '8rem'
                } })] }));
}
//# sourceMappingURL=Progress.js.map