/**
 * Shared utilities for SONORA platform
 */

import type { ID, Timestamp, TimeSeconds, VolumeLevel, BreakpointName } from '../types';

/** Generate a unique ID */
export function generateId(): ID {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}` as ID;
}

/** Get current timestamp */
export function now(): Timestamp {
  return Date.now() as Timestamp;
}

/** Format time in seconds to MM:SS or HH:MM:SS */
export function formatTime(seconds: TimeSeconds): string {
  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/** Parse time string (MM:SS or HH:MM:SS) to seconds */
export function parseTime(timeStr: string): TimeSeconds {
  const parts = timeStr.split(':').map(Number);
  if (parts.length === 2 && parts[0] !== undefined && parts[1] !== undefined) {
    return (parts[0] * 60 + parts[1]) as TimeSeconds;
  }
  if (parts.length === 3 && parts[0] !== undefined && parts[1] !== undefined && parts[2] !== undefined) {
    return (parts[0] * 3600 + parts[1] * 60 + parts[2]) as TimeSeconds;
  }
  return 0 as TimeSeconds;
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** Clamp volume level (0-1) */
export function clampVolume(value: number): VolumeLevel {
  return clamp(value, 0, 1) as VolumeLevel;
}

/** Linear interpolation */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

/** Debounce function */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

/** Throttle function */
export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/** Deep clone an object */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime()) as unknown as T;
  if (Array.isArray(obj)) return obj.map(deepClone) as unknown as T;
  const cloned = {} as T;
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

/** Check if value is empty (null, undefined, empty string, empty array, empty object) */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

/** Get initials from a name */
export function getInitials(name: string, maxLength = 2): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, maxLength);
}

/** Truncate string with ellipsis */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength - 1)}…`;
}

/** Format file size in human readable format */
export function formatFileSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

/** Get file extension from filename */
export function getFileExtension(filename: string): string {
  const lastDot = filename.lastIndexOf('.');
  if (lastDot === -1) return '';
  return filename.slice(lastDot + 1).toLowerCase();
}

/** Check if file is audio format */
export function isAudioFile(filename: string): boolean {
  const audioExtensions = ['mp3', 'flac', 'ogg', 'wav', 'm4a', 'aac', 'opus'];
  return audioExtensions.includes(getFileExtension(filename));
}

/** Check if file is image format */
export function isImageFile(filename: string): boolean {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif'];
  return imageExtensions.includes(getFileExtension(filename));
}

/** Create object URL for file */
export function createObjectURL(file: File | Blob): string {
  return URL.createObjectURL(file);
}

/** Revoke object URL */
export function revokeObjectURL(url: string): void {
  URL.revokeObjectURL(url);
}

/** Sleep/delay utility */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Retry a function with exponential backoff */
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: Error | undefined;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (attempt < maxAttempts) {
        await sleep(baseDelay * Math.pow(2, attempt - 1));
      }
    }
  }
  throw lastError;
}

/** Get current breakpoint from window width */
export function getCurrentBreakpoint(width = window.innerWidth): BreakpointName {
  const breakpoints: { name: BreakpointName; minWidth: number }[] = [
    { name: '2xl', minWidth: 1536 },
    { name: 'xl', minWidth: 1280 },
    { name: 'lg', minWidth: 1024 },
    { name: 'md', minWidth: 768 },
    { name: 'sm', minWidth: 640 },
    { name: 'xs', minWidth: 0 }
  ];
  return breakpoints.find((bp) => width >= bp.minWidth)?.name ?? 'xs';
}

/** Check if running in Tauri environment */
export function isTauri(): boolean {
  return typeof window !== 'undefined' && '__TAURI__' in window;
}

/** Check if running in Electron environment */
export function isElectron(): boolean {
  return typeof window !== 'undefined' && 'electron' in window;
}

/** Check if running as PWA */
export function isPWA(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(display-mode: standalone)').matches;
}

/** Get platform info */
export function getPlatform(): { os: string; isMobile: boolean; isDesktop: boolean } {
  if (typeof navigator === 'undefined') {
    return { os: 'unknown', isMobile: false, isDesktop: true };
  }
  const userAgent = navigator.userAgent.toLowerCase();
  const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
  let os = 'unknown';
  if (userAgent.includes('win')) os = 'windows';
  else if (userAgent.includes('mac')) os = 'macos';
  else if (userAgent.includes('linux')) os = 'linux';
  else if (userAgent.includes('android')) os = 'android';
  else if (userAgent.includes('ios') || userAgent.includes('iphone') || userAgent.includes('ipad')) os = 'ios';
  return { os, isMobile, isDesktop: !isMobile };
}

/** Class name utility (similar to clsx but minimal) */
export function cn(...classes: (string | boolean | undefined | null | Record<string, boolean>)[]): string {
  return classes
    .flatMap((c) => {
      if (!c) return [];
      if (typeof c === 'string') return c;
      if (typeof c === 'object') return Object.entries(c).filter(([, v]) => v).map(([k]) => k);
      return [];
    })
    .join(' ');
}

/** Create a style object from CSS custom properties */
export function createStyleFromProps(props: Record<string, string | number>): Record<string, string> {
  const style: Record<string, string> = {};
  for (const [key, value] of Object.entries(props)) {
    style[key] = String(value);
  }
  return style;
}