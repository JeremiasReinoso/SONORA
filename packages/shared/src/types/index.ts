/**
 * Shared types for SONORA platform
 * Music belongs to you
 */

/** Unique identifier type */
export type ID = string & { readonly __brand: unique symbol };

/** Create a branded ID */
export function createId(): ID {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}` as ID;
}

/** Timestamp in milliseconds */
export type Timestamp = number & { readonly __brand: unique symbol };

/** Create a timestamp */
export function createTimestamp(): Timestamp {
  return Date.now() as Timestamp;
}

/** Audio file formats supported */
export type AudioFormat = 'mp3' | 'flac' | 'ogg' | 'wav' | 'm4a' | 'aac' | 'opus';

/** Image formats supported for artwork */
export type ImageFormat = 'jpeg' | 'png' | 'webp' | 'avif';

/** User roles in the system */
export type UserRole = 'guest' | 'user' | 'plus' | 'artist' | 'admin';

/** Playback state */
export type PlaybackState = 'idle' | 'loading' | 'playing' | 'paused' | 'ended' | 'error';

/** Repeat mode */
export type RepeatMode = 'off' | 'all' | 'one';

/** Shuffle state */
export type ShuffleState = boolean;

/** Volume level (0-1) */
export type VolumeLevel = number & { readonly __brand: unique symbol };

/** Create a volume level (clamped 0-1) */
export function createVolumeLevel(value: number): VolumeLevel {
  return Math.max(0, Math.min(1, value)) as VolumeLevel;
}

/** Time in seconds */
export type TimeSeconds = number & { readonly __brand: unique symbol };

/** Create time in seconds */
export function createTimeSeconds(value: number): TimeSeconds {
  return Math.max(0, value) as TimeSeconds;
}

/** Theme mode */
export type ThemeMode = 'light' | 'dark' | 'system';

/** Color format */
export type ColorFormat = 'hex' | 'rgb' | 'hsl';

/** CSS Custom Property name */
export type CSSCustomProperty = `--${string}`;

/** Breakpoint names */
export type BreakpointName = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** Breakpoint values in pixels */
export const BREAKPOINTS: Record<BreakpointName, number> = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
};

/** Media query strings */
export const MEDIA_QUERIES: Record<BreakpointName, string> = {
  xs: '(min-width: 0px)',
  sm: '(min-width: 640px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1280px)',
  '2xl': '(min-width: 1536px)'
};

/** Navigation section identifiers */
export type NavSection =
  | 'home'
  | 'explore'
  | 'search'
  | 'library'
  | 'albums'
  | 'artists'
  | 'favorites'
  | 'playlists'
  | 'settings';

/** Sidebar state */
export type SidebarState = 'expanded' | 'collapsed' | 'mobile-hidden' | 'mobile-visible';

/** Toast notification type */
export type ToastType = 'info' | 'success' | 'warning' | 'error';

/** File import status */
export type ImportStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

/** Sort direction */
export type SortDirection = 'asc' | 'desc';

/** Generic sort configuration */
export interface SortConfig<T extends string = string> {
  field: T;
  direction: SortDirection;
}

/** Pagination parameters */
export interface PaginationParams {
  page: number;
  limit: number;
}

/** Paginated response */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/** API Error response */
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: Timestamp;
}

/** Result type for operations that can fail */
export type Result<T, E = ApiError> =
  | { ok: true; value: T }
  | { ok: false; error: E };

/** Create a success result */
export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

/** Create an error result */
export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

/** Check if result is ok */
export function isOk<T, E>(result: Result<T, E>): result is { ok: true; value: T } {
  return result.ok;
}

/** Check if result is error */
export function isErr<T, E>(result: Result<T, E>): result is { ok: false; error: E } {
  return !result.ok;
}