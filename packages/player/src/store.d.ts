/**
 * Player Zustand Store
 */
import type { PlayerStore, PlayableTrack, QueueItem, PlayerConfig } from './types';
/** Create player store */
export declare const createPlayerStore: (config?: Partial<PlayerConfig>) => import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<PlayerStore>, "subscribe"> & {
    subscribe: {
        (listener: (selectedState: PlayerStore, previousSelectedState: PlayerStore) => void): () => void;
        <U>(selector: (state: PlayerStore) => U, listener: (selectedState: U, previousSelectedState: U) => void, options?: {
            equalityFn?: ((a: U, b: U) => boolean) | undefined;
            fireImmediately?: boolean;
        } | undefined): () => void;
    };
}>;
/** Default store instance */
export declare const usePlayerStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<PlayerStore>, "subscribe"> & {
    subscribe: {
        (listener: (selectedState: PlayerStore, previousSelectedState: PlayerStore) => void): () => void;
        <U>(selector: (state: PlayerStore) => U, listener: (selectedState: U, previousSelectedState: U) => void, options?: {
            equalityFn?: ((a: U, b: U) => boolean) | undefined;
            fireImmediately?: boolean;
        } | undefined): () => void;
    };
}>;
/** Selectors */
export declare const selectCurrentTrack: (state: PlayerStore) => PlayableTrack | null;
export declare const selectQueue: (state: PlayerStore) => QueueItem[];
export declare const selectQueueIndex: (state: PlayerStore) => number;
export declare const selectPlaybackState: (state: PlayerStore) => import("@sonora/shared").PlaybackState;
export declare const selectCurrentTime: (state: PlayerStore) => import("@sonora/shared").TimeSeconds;
export declare const selectDuration: (state: PlayerStore) => import("@sonora/shared").TimeSeconds;
export declare const selectVolume: (state: PlayerStore) => import("@sonora/shared").VolumeLevel;
export declare const selectMuted: (state: PlayerStore) => boolean;
export declare const selectRepeat: (state: PlayerStore) => import("@sonora/shared").RepeatMode;
export declare const selectShuffle: (state: PlayerStore) => boolean;
export declare const selectPlaybackRate: (state: PlayerStore) => number;
export declare const selectError: (state: PlayerStore) => string | null;
export declare const selectLoading: (state: PlayerStore) => boolean;
export declare const selectProgress: (state: PlayerStore) => number;
export declare const selectFormattedTime: (state: PlayerStore) => {
    current: string;
    total: string;
};
//# sourceMappingURL=store.d.ts.map