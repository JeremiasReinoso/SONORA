/**
 * Shared types for SONORA platform
 * Music belongs to you
 */
/** Create a branded ID */
export function createId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`;
}
/** Create a timestamp */
export function createTimestamp() {
    return Date.now();
}
/** Create a volume level (clamped 0-1) */
export function createVolumeLevel(value) {
    return Math.max(0, Math.min(1, value));
}
/** Create time in seconds */
export function createTimeSeconds(value) {
    return Math.max(0, value);
}
/** Breakpoint values in pixels */
export const BREAKPOINTS = {
    xs: 0,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536
};
/** Media query strings */
export const MEDIA_QUERIES = {
    xs: '(min-width: 0px)',
    sm: '(min-width: 640px)',
    md: '(min-width: 768px)',
    lg: '(min-width: 1024px)',
    xl: '(min-width: 1280px)',
    '2xl': '(min-width: 1536px)'
};
/** Create a success result */
export function ok(value) {
    return { ok: true, value };
}
/** Create an error result */
export function err(error) {
    return { ok: false, error };
}
/** Check if result is ok */
export function isOk(result) {
    return result.ok;
}
/** Check if result is error */
export function isErr(result) {
    return !result.ok;
}
//# sourceMappingURL=index.js.map