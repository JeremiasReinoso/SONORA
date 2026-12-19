/**
 * Player Zustand Store
 */
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { createHTMLAudioEngine } from './engine';
import { QueueManager } from './queue';
import { DEFAULT_PLAYER_CONFIG } from './types';
/** Create initial state */
const createInitialState = () => ({
    state: 'idle',
    currentTrack: null,
    queue: [],
    queueIndex: -1,
    currentTime: 0,
    duration: 0,
    volume: DEFAULT_PLAYER_CONFIG.defaultVolume,
    muted: false,
    repeat: 'off',
    shuffle: false,
    playbackRate: 1,
    error: null,
    loading: false
});
/** Create player store */
export const createPlayerStore = (config = {}) => {
    const mergedConfig = { ...DEFAULT_PLAYER_CONFIG, ...config };
    // Engine instance
    let engine = null;
    let queueManager = new QueueManager();
    let initialized = false;
    const store = create()(subscribeWithSelector((set, get) => ({
        ...createInitialState(),
        /** Initialize audio engine */
        initialize: async () => {
            if (initialized)
                return;
            engine = createHTMLAudioEngine(mergedConfig);
            await engine.initialize();
            // Set up engine listeners
            engine.on('play', () => set({ state: 'playing' }));
            engine.on('pause', () => set({ state: 'paused' }));
            engine.on('ended', () => get().handleTrackEnded());
            engine.on('timeupdate', () => {
                if (engine) {
                    set({ currentTime: engine.getCurrentTime() });
                }
            });
            engine.on('loadedmetadata', () => {
                if (engine) {
                    set({ duration: engine.getDuration(), loading: false });
                }
            });
            engine.on('error', (error) => {
                set({ error: error instanceof Error ? error.message : 'Error de reproducción', loading: false, state: 'error' });
            });
            engine.on('waiting', () => set({ loading: true }));
            engine.on('canplay', () => set({ loading: false }));
            initialized = true;
        },
        /** Handle track ended */
        handleTrackEnded: async () => {
            const { repeat, shuffle, queue, queueIndex, autoPlayNext } = get();
            if (repeat === 'one' && queue[queueIndex]) {
                // Repeat current track
                await get().play(queue[queueIndex]);
                return;
            }
            if (autoPlayNext) {
                await get().next();
            }
            else {
                set({ state: 'ended', currentTime: get().duration });
            }
        },
        /** Play track */
        play: async (track) => {
            const { currentTrack, queue, queueIndex } = get();
            if (!engine) {
                await get().initialize();
            }
            if (!engine)
                throw new Error('Audio engine not initialized');
            let targetTrack = track;
            let targetIndex = queueIndex;
            if (targetTrack) {
                // Find or add track
                targetIndex = queueManager.findIndexById(targetTrack.id);
                if (targetIndex === -1) {
                    queueManager.addTrack(targetTrack);
                    targetIndex = queueManager.getLength() - 1;
                }
            }
            else if (currentTrack) {
                // Resume current
                targetTrack = currentTrack;
            }
            else if (queue.length > 0) {
                // Play first in queue
                targetIndex = 0;
                targetTrack = queue[0];
            }
            else {
                return; // Nothing to play
            }
            set({ loading: true, error: null });
            try {
                await engine.load(targetTrack);
                await engine.play();
                set({
                    currentTrack: targetTrack,
                    queueIndex: targetIndex,
                    state: 'playing',
                    queue: queueManager.getQueue()
                });
                // Preload next track
                const nextIndex = get().getNextIndex(targetIndex);
                if (nextIndex !== -1 && queue[nextIndex]) {
                    engine.preloadNext(queue[nextIndex]);
                }
            }
            catch (error) {
                set({
                    error: error instanceof Error ? error.message : 'Error al reproducir',
                    loading: false,
                    state: 'error'
                });
                throw error;
            }
        },
        /** Pause playback */
        pause: () => {
            engine?.pause();
            set({ state: 'paused' });
        },
        /** Toggle play/pause */
        togglePlay: async () => {
            const { state, currentTrack } = get();
            if (state === 'playing') {
                get().pause();
            }
            else {
                await get().play(currentTrack || undefined);
            }
        },
        /** Stop playback */
        stop: () => {
            engine?.stop();
            set({
                state: 'idle',
                currentTrack: null,
                queueIndex: -1,
                currentTime: 0,
                duration: 0
            });
        },
        /** Seek to time */
        seek: (time) => {
            engine?.seek(time);
            set({ currentTime: time });
        },
        /** Seek by delta */
        seekBy: (delta) => {
            const { currentTime, duration } = get();
            const newTime = Math.max(0, Math.min(duration, currentTime + delta));
            get().seek(newTime);
        },
        /** Set volume */
        setVolume: (volume) => {
            engine?.setVolume(volume);
            set({ volume, muted: volume === 0 });
        },
        /** Toggle mute */
        toggleMute: () => {
            const { muted, volume } = get();
            const newMuted = !muted;
            engine?.setMuted(newMuted);
            set({ muted: newMuted, volume: newMuted ? 0 : volume });
        },
        /** Set repeat mode */
        setRepeat: (repeat) => {
            set({ repeat });
        },
        /** Toggle shuffle */
        toggleShuffle: () => {
            const newShuffle = queueManager.toggleShuffle();
            set({ shuffle: newShuffle });
        },
        /** Set playback rate */
        setPlaybackRate: (rate) => {
            const clampedRate = Math.max(0.25, Math.min(4, rate));
            engine?.setPlaybackRate(clampedRate);
            set({ playbackRate: clampedRate });
        },
        /** Play next track */
        next: async () => {
            const { queue, queueIndex, shuffle } = get();
            if (queue.length === 0)
                return;
            let nextIndex;
            if (shuffle) {
                nextIndex = queueManager.getShuffleNext(queueIndex);
            }
            else {
                nextIndex = queueIndex + 1;
                if (nextIndex >= queue.length)
                    nextIndex = 0;
            }
            await get().playAtIndex(nextIndex);
        },
        /** Play previous track */
        previous: async () => {
            const { queue, queueIndex, shuffle, currentTime } = get();
            if (queue.length === 0)
                return;
            // If more than 3 seconds into track, restart current
            if (currentTime > 3) {
                get().seek(0);
                return;
            }
            let prevIndex;
            if (shuffle) {
                prevIndex = queueManager.getShufflePrevious(queueIndex);
            }
            else {
                prevIndex = queueIndex - 1;
                if (prevIndex < 0)
                    prevIndex = queue.length - 1;
            }
            await get().playAtIndex(prevIndex);
        },
        /** Add to queue */
        addToQueue: (track, position) => {
            queueManager.addTrack(track, position);
            set({ queue: queueManager.getQueue() });
        },
        /** Add multiple to queue */
        addMultipleToQueue: (tracks, position) => {
            queueManager.addTracks(tracks, position);
            set({ queue: queueManager.getQueue() });
        },
        /** Remove from queue */
        removeFromQueue: (position) => {
            const { queueIndex } = get();
            queueManager.removeTrack(position);
            // Adjust queueIndex if needed
            let newQueueIndex = queueIndex;
            if (position < queueIndex) {
                newQueueIndex = queueIndex - 1;
            }
            else if (position === queueIndex) {
                newQueueIndex = -1;
            }
            set({ queue: queueManager.getQueue(), queueIndex: newQueueIndex });
        },
        /** Clear queue */
        clearQueue: () => {
            queueManager.clear();
            set({ queue: [], queueIndex: -1, currentTrack: null });
        },
        /** Reorder queue */
        reorderQueue: (fromIndex, toIndex) => {
            queueManager.reorder(fromIndex, toIndex);
            set({ queue: queueManager.getQueue() });
        },
        /** Set queue */
        setQueue: (tracks, startIndex = 0) => {
            queueManager.setQueue(tracks, startIndex);
            set({ queue: queueManager.getQueue(), queueIndex: startIndex });
        },
        /** Play at index */
        playAtIndex: async (index) => {
            const { queue } = get();
            if (index >= 0 && index < queue.length) {
                await get().play(queue[index]);
            }
        },
        /** Load track without playing */
        load: async (track) => {
            if (!engine) {
                await get().initialize();
            }
            if (!engine)
                throw new Error('Audio engine not initialized');
            set({ loading: true });
            await engine.load(track);
            set({ currentTrack: track, loading: false });
        },
        /** Get next index helper */
        getNextIndex: (currentIndex) => {
            const { queue, shuffle } = get();
            if (queue.length === 0)
                return -1;
            if (shuffle) {
                return queueManager.getShuffleNext(currentIndex);
            }
            const next = currentIndex + 1;
            return next < queue.length ? next : 0;
        },
        /** Get previous index helper */
        getPreviousIndex: (currentIndex) => {
            const { queue, shuffle } = get();
            if (queue.length === 0)
                return -1;
            if (shuffle) {
                return queueManager.getShufflePrevious(currentIndex);
            }
            const prev = currentIndex - 1;
            return prev >= 0 ? prev : queue.length - 1;
        },
        /** Cleanup */
        destroy: () => {
            engine?.destroy();
            engine = null;
            queueManager = new QueueManager();
            initialized = false;
            set(createInitialState());
        }
    })));
    return store;
};
/** Default store instance */
export const usePlayerStore = createPlayerStore();
/** Selectors */
export const selectCurrentTrack = (state) => state.currentTrack;
export const selectQueue = (state) => state.queue;
export const selectQueueIndex = (state) => state.queueIndex;
export const selectPlaybackState = (state) => state.state;
export const selectCurrentTime = (state) => state.currentTime;
export const selectDuration = (state) => state.duration;
export const selectVolume = (state) => state.volume;
export const selectMuted = (state) => state.muted;
export const selectRepeat = (state) => state.repeat;
export const selectShuffle = (state) => state.shuffle;
export const selectPlaybackRate = (state) => state.playbackRate;
export const selectError = (state) => state.error;
export const selectLoading = (state) => state.loading;
export const selectProgress = (state) => state.duration > 0 ? state.currentTime / state.duration : 0;
export const selectFormattedTime = (state) => ({
    current: formatTime(state.currentTime),
    total: formatTime(state.duration)
});
/** Format time helper */
function formatTime(seconds) {
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
//# sourceMappingURL=store.js.map