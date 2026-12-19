/**
 * Shared utilities for SONORA platform
 */
import type { ID, Timestamp, TimeSeconds, VolumeLevel, BreakpointName } from '../types';
/** Generate a unique ID */
export declare function generateId(): ID;
/** Get current timestamp */
export declare function now(): Timestamp;
/** Format time in seconds to MM:SS or HH:MM:SS */
export declare function formatTime(seconds: TimeSeconds): string;
/** Parse time string (MM:SS or HH:MM:SS) to seconds */
export declare function parseTime(timeStr: string): TimeSeconds;
/** Clamp a number between min and max */
export declare function clamp(value: number, min: number, max: number): number;
/** Clamp volume level (0-1) */
export declare function clampVolume(value: number): VolumeLevel;
/** Linear interpolation */
export declare function lerp(start: number, end: number, factor: number): number;
/** Debounce function */
export declare function debounce<T extends (...args: unknown[]) => unknown>(fn: T, delay: number): (...args: Parameters<T>) => void;
/** Throttle function */
export declare function throttle<T extends (...args: unknown[]) => unknown>(fn: T, limit: number): (...args: Parameters<T>) => void;
/** Deep clone an object */
export declare function deepClone<T>(obj: T): T;
/** Check if value is empty (null, undefined, empty string, empty array, empty object) */
export declare function isEmpty(value: unknown): boolean;
/** Get initials from a name */
export declare function getInitials(name: string, maxLength?: number): string;
/** Truncate string with ellipsis */
export declare function truncate(str: string, maxLength: number): string;
/** Format file size in human readable format */
export declare function formatFileSize(bytes: number): string;
/** Get file extension from filename */
export declare function getFileExtension(filename: string): string;
/** Check if file is audio format */
export declare function isAudioFile(filename: string): boolean;
/** Check if file is image format */
export declare function isImageFile(filename: string): boolean;
/** Create object URL for file */
export declare function createObjectURL(file: File | Blob): string;
/** Revoke object URL */
export declare function revokeObjectURL(url: string): void;
/** Sleep/delay utility */
export declare function sleep(ms: number): Promise<void>;
/** Retry a function with exponential backoff */
export declare function retry<T>(fn: () => Promise<T>, maxAttempts?: number, baseDelay?: number): Promise<T>;
/** Get current breakpoint from window width */
export declare function getCurrentBreakpoint(width?: number): BreakpointName;
/** Check if running in Tauri environment */
export declare function isTauri(): boolean;
/** Check if running in Electron environment */
export declare function isElectron(): boolean;
/** Check if running as PWA */
export declare function isPWA(): boolean;
/** Get platform info */
export declare function getPlatform(): {
    os: string;
    isMobile: boolean;
    isDesktop: boolean;
};
/** Class name utility (similar to clsx but minimal) */
export declare function cn(...classes: (string | boolean | undefined | null | Record<string, boolean>)[]): string;
/** Create a style object from CSS custom properties */
export declare function createStyleFromProps(props: Record<string, string | number>): Record<string, string>;
//# sourceMappingURL=index.d.ts.map