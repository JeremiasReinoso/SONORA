/**
 * Player Hooks
 */
import type { PlayableTrack } from '../types';
/** Player hook with all state and actions */
export declare function usePlayer(): {
    state: import("@sonora/shared").PlaybackState;
    currentTrack: PlayableTrack | null;
    queue: import("..").QueueItem[];
    queueIndex: number;
    currentTime: import("@sonora/shared").TimeSeconds;
    duration: import("@sonora/shared").TimeSeconds;
    volume: import("@sonora/shared").VolumeLevel;
    muted: boolean;
    repeat: import("@sonora/shared").RepeatMode;
    shuffle: import("@sonora/shared").ShuffleState;
    playbackRate: number;
    error: string | null;
    loading: boolean;
    play: (track?: PlayableTrack) => Promise<void>;
    pause: () => void;
    togglePlay: () => Promise<void>;
    stop: () => void;
    seek: (time: import("@sonora/shared").TimeSeconds) => void;
    seekBy: (delta: import("@sonora/shared").TimeSeconds) => void;
    setVolume: (volume: import("@sonora/shared").VolumeLevel) => void;
    toggleMute: () => void;
    setRepeat: (repeat: import("@sonora/shared").RepeatMode) => void;
    toggleShuffle: () => void;
    setPlaybackRate: (rate: number) => void;
    next: () => Promise<void>;
    previous: () => Promise<void>;
    addToQueue: (track: PlayableTrack, position?: number) => void;
    addMultipleToQueue: (tracks: PlayableTrack[], position?: number) => void;
    removeFromQueue: (position: number) => void;
    clearQueue: () => void;
    reorderQueue: (fromIndex: number, toIndex: number) => void;
    setQueue: (tracks: PlayableTrack[], startIndex?: number) => void;
    playAtIndex: (index: number) => Promise<void>;
    load: (track: PlayableTrack) => Promise<void>;
    progress: number;
    formattedTime: {
        current: string;
        total: string;
    };
    isPlaying: boolean;
    isPaused: boolean;
    isLoading: boolean;
    hasError: boolean;
    canPlayNext: boolean;
    canPlayPrevious: boolean;
};
/** Hook for current track only */
export declare function useCurrentTrack(): PlayableTrack | null;
/** Hook for playback state */
export declare function usePlaybackState(): import("@sonora/shared").PlaybackState;
/** Hook for progress */
export declare function useProgress(): {
    progress: number;
    currentTime: import("@sonora/shared").TimeSeconds;
    duration: import("@sonora/shared").TimeSeconds;
    formattedTime: {
        current: string;
        total: string;
    };
};
/** Hook for volume */
export declare function useVolume(): {
    volume: import("@sonora/shared").VolumeLevel;
    muted: boolean;
    setVolume: (volume: import("@sonora/shared").VolumeLevel) => void;
    toggleMute: () => void;
};
/** Hook for queue */
export declare function useQueue(): {
    queue: import("..").QueueItem[];
    queueIndex: number;
    addToQueue: (track: PlayableTrack, position?: number) => void;
    addMultipleToQueue: (tracks: PlayableTrack[], position?: number) => void;
    removeFromQueue: (position: number) => void;
    clearQueue: () => void;
    reorderQueue: (fromIndex: number, toIndex: number) => void;
    setQueue: (tracks: PlayableTrack[], startIndex?: number) => void;
    length: number;
    isEmpty: boolean;
};
/** Hook for playback controls */
export declare function usePlaybackControls(): {
    play: (track?: PlayableTrack) => Promise<void>;
    pause: () => void;
    togglePlay: () => Promise<void>;
    stop: () => void;
    next: () => Promise<void>;
    previous: () => Promise<void>;
    seek: (time: import("@sonora/shared").TimeSeconds) => void;
    seekBy: (delta: import("@sonora/shared").TimeSeconds) => void;
    setRepeat: (repeat: import("@sonora/shared").RepeatMode) => void;
    toggleShuffle: () => void;
    setPlaybackRate: (rate: number) => void;
    state: import("@sonora/shared").PlaybackState;
    repeat: import("@sonora/shared").RepeatMode;
    shuffle: boolean;
    playbackRate: number;
    isPlaying: boolean;
};
/** Hook for creating playable track from library item */
export declare function useCreatePlayableTrack(): {
    createTrack: (item: {
        id: string;
        title: string;
        artist: string;
        album?: string;
        albumId?: string;
        artistId?: string;
        duration: number;
        artworkUrl?: string;
        audioUrl: string;
        format: string;
        file?: File;
    }) => PlayableTrack;
    createObjectURL: (file: File) => string;
    revokeObjectURL: (url: string) => void;
};
//# sourceMappingURL=index.d.ts.map