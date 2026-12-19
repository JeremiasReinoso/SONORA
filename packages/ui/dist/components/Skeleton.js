import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Skeleton({ variant = 'text', width, height, styleVars, className = '', ...props }) {
    const style = {
        ...styleVars,
        width,
        height
    };
    const variantClasses = {
        text: 'h-4 rounded',
        circular: 'rounded-full',
        rectangular: 'rounded-md',
        card: 'rounded-lg',
        square: 'rounded-md'
    };
    const combinedClassName = ['skeleton', variantClasses[variant], className].filter(Boolean).join(' ');
    return _jsx("div", { className: combinedClassName, style: style, ...props });
}
export function MediaCardSkeleton({ aspectRatio = 'square', showTitle = true, showSubtitle = true }) {
    return (_jsxs("div", { className: "card card-skeleton group", style: { aspectRatio: aspectRatio === 'square' ? '1 / 1' : '4 / 3' }, children: [_jsx(Skeleton, { variant: "rectangular", className: "w-full h-full rounded-t-lg" }), showTitle && _jsx(Skeleton, { variant: "text", className: "mt-3 w-3/4" }), showSubtitle && _jsx(Skeleton, { variant: "text", className: "mt-1 w-1/2" })] }));
}
/** Skeleton for track row */
export function TrackRowSkeleton() {
    return (_jsxs("div", { className: "flex items-center gap-3 p-2", children: [_jsx(Skeleton, { variant: "square", className: "w-10 h-10 rounded", style: { width: '2.5rem', height: '2.5rem' } }), _jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [_jsx(Skeleton, { variant: "text", className: "w-3/4" }), _jsx(Skeleton, { variant: "text", className: "w-1/2" })] }), _jsx(Skeleton, { variant: "text", className: "w-16" })] }));
}
/** Skeleton for sidebar */
export function SidebarSkeleton({ collapsed = false }) {
    return (_jsxs("div", { className: "flex flex-col h-full", children: [_jsx("div", { className: "h-16 border-b border-neutral-300 dark:border-neutral-700" }), _jsx("nav", { className: "flex-1 overflow-y-auto p-3 space-y-1", "aria-label": "Navegaci\u00F3n principal", children: Array.from({ length: 9 }).map((_, i) => (_jsx(Skeleton, { variant: "rectangular", className: collapsed ? 'w-10 h-10 mx-auto' : 'w-full h-10', style: { height: '2.75rem' } }, i))) }), _jsxs("div", { className: "border-t border-neutral-300 dark:border-neutral-700 p-3 space-y-3", children: [_jsx(Skeleton, { variant: "rectangular", className: collapsed ? 'w-10 h-10 mx-auto' : 'w-full h-10' }), _jsx(Skeleton, { variant: "circular", className: collapsed ? 'w-10 h-10 mx-auto' : 'w-10 h-10', style: { width: '2.5rem', height: '2.5rem' } })] })] }));
}
/** Skeleton for player */
export function PlayerSkeleton() {
    return (_jsxs("div", { className: "player-skeleton flex items-center gap-4 p-4 h-full", children: [_jsx(Skeleton, { variant: "square", className: "w-14 h-14 rounded", style: { width: '3.5rem', height: '3.5rem' } }), _jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [_jsx(Skeleton, { variant: "text", className: "w-1/3" }), _jsx(Skeleton, { variant: "text", className: "w-1/4" }), _jsx(Skeleton, { variant: "rectangular", className: "w-full h-1" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("div", { className: "flex items-center gap-2", children: Array.from({ length: 5 }).map((_, i) => (_jsx(Skeleton, { variant: "rectangular", className: "w-6 h-6 rounded" }, i))) }), _jsx(Skeleton, { variant: "rectangular", className: "w-24 h-1" })] })] }));
}
//# sourceMappingURL=Skeleton.js.map