/**
 * Player Types - Audio Engine Abstraction
 */
import type { ID, Timestamp, TimeSeconds, VolumeLevel, PlaybackState, RepeatMode, ShuffleState, AudioFormat } from '@sonora/shared';
/** Audio engine type */
export type AudioEngineType = 'html' | 'webaudio';
/** Track metadata for playback */
export interface PlayableTrack {
    id: ID;
    title: string;
    artist: string;
    album?: string;
    albumId?: ID;
    artistId?: ID;
    duration: TimeSeconds;
    artworkUrl?: string;
    audioUrl: string;
    format: AudioFormat;
    /** Local file object (for local files) */
    file?: File;
    /** Object URL for local files */
    objectUrl?: string;
}
/** Queue item */
export interface QueueItem extends PlayableTrack {
    /** Queue position */
    position: number;
    /** Added timestamp */
    addedAt: Timestamp;
}
/** Player configuration */
export interface PlayerConfig {
    /** Audio engine to use */
    engine: AudioEngineType;
    /** Default volume (0-1) */
    defaultVolume: VolumeLevel;
    /** Crossfade duration in seconds */
    crossfadeDuration: TimeSeconds;
    /** Preload next track */
    preloadNext: boolean;
    /** Auto-play next track */
    autoPlayNext: boolean;
}
/** Default player configuration */
export declare const DEFAULT_PLAYER_CONFIG: PlayerConfig;
/** Player state */
export interface PlayerState {
    /** Current playback state */
    state: PlaybackState;
    /** Current track */
    currentTrack: PlayableTrack | null;
    /** Current queue */
    queue: QueueItem[];
    /** Current queue index */
    queueIndex: number;
    /** Current time in seconds */
    currentTime: TimeSeconds;
    /** Duration in seconds */
    duration: TimeSeconds;
    /** Volume level (0-1) */
    volume: VolumeLevel;
    /** Muted state */
    muted: boolean;
    /** Repeat mode */
    repeat: RepeatMode;
    /** Shuffle state */
    shuffle: ShuffleState;
    /** Playback rate */
    playbackRate: number;
    /** Error if any */
    error: string | null;
    /** Loading state */
    loading: boolean;
}
/** Player actions */
export interface PlayerActions {
    /** Play current or specific track */
    play: (track?: PlayableTrack) => Promise<void>;
    /** Pause playback */
    pause: () => void;
    /** Toggle play/pause */
    togglePlay: () => Promise<void>;
    /** Stop playback */
    stop: () => void;
    /** Seek to time */
    seek: (time: TimeSeconds) => void;
    /** Seek by delta */
    seekBy: (delta: TimeSeconds) => void;
    /** Set volume */
    setVolume: (volume: VolumeLevel) => void;
    /** Toggle mute */
    toggleMute: () => void;
    /** Set repeat mode */
    setRepeat: (repeat: RepeatMode) => void;
    /** Toggle shuffle */
    toggleShuffle: () => void;
    /** Set playback rate */
    setPlaybackRate: (rate: number) => void;
    /** Play next track */
    next: () => Promise<void>;
    /** Play previous track */
    previous: () => Promise<void>;
    /** Add track to queue */
    addToQueue: (track: PlayableTrack, position?: number) => void;
    /** Add multiple tracks to queue */
    addMultipleToQueue: (tracks: PlayableTrack[], position?: number) => void;
    /** Remove track from queue */
    removeFromQueue: (position: number) => void;
    /** Clear queue */
    clearQueue: () => void;
    /** Reorder queue */
    reorderQueue: (fromIndex: number, toIndex: number) => void;
    /** Set queue */
    setQueue: (tracks: PlayableTrack[], startIndex?: number) => void;
    /** Play track at index */
    playAtIndex: (index: number) => Promise<void>;
    /** Load track without playing */
    load: (track: PlayableTrack) => Promise<void>;
}
/** Player store type */
export type PlayerStore = PlayerState & PlayerActions;
/** Audio engine interface */
export interface AudioEngine {
    /** Engine type */
    readonly type: AudioEngineType;
    /** Initialize engine */
    initialize: () => Promise<void>;
    /** Load a track */
    load: (track: PlayableTrack) => Promise<void>;
    /** Play */
    play: () => Promise<void>;
    /** Pause */
    pause: () => void;
    /** Stop */
    stop: () => void;
    /** Seek to time */
    seek: (time: TimeSeconds) => void;
    /** Get current time */
    getCurrentTime: () => TimeSeconds;
    /** Get duration */
    getDuration: () => TimeSeconds;
    /** Set volume */
    setVolume: (volume: VolumeLevel) => void;
    /** Get volume */
    getVolume: () => VolumeLevel;
    /** Set muted */
    setMuted: (muted: boolean) => void;
    /** Get muted */
    getMuted: () => boolean;
    /** Set playback rate */
    setPlaybackRate: (rate: number) => void;
    /** Get playback rate */
    getPlaybackRate: () => number;
    /** Set crossfade */
    setCrossfade?: (duration: TimeSeconds) => void;
    /** Preload next track */
    preloadNext?: (track: PlayableTrack) => Promise<void>;
    /** Add event listener */
    on: (event: AudioEngineEvent, listener: AudioEngineListener) => void;
    /** Remove event listener */
    off: (event: AudioEngineEvent, listener: AudioEngineListener) => void;
    /** Destroy engine */
    destroy: () => void;
}
/** Audio engine events */
export type AudioEngineEvent = 'play' | 'pause' | 'ended' | 'timeupdate' | 'loadedmetadata' | 'error' | 'waiting' | 'canplay' | 'stalled' | 'volumechange' | 'ratechange';
/** Audio engine listener */
export type AudioEngineListener = (data?: unknown) => void;
/** Engine factory */
export interface AudioEngineFactory {
    create: (config: PlayerConfig) => AudioEngine;
}
//# sourceMappingURL=types.d.ts.map