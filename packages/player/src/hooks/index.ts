/**
 * Player Hooks
 */

import { useMemo, useSyncExternalStore } from 'react';
import type { PlayerStore, PlayableTrack, TimeSeconds, VolumeLevel, RepeatMode } from '../types';
import { usePlayerStore, selectCurrentTrack, selectQueue, selectQueueIndex, selectPlaybackState, selectCurrentTime, selectDuration, selectVolume, selectMuted, selectRepeat, selectShuffle, selectPlaybackRate, selectError, selectLoading, selectProgress, selectFormattedTime } from '../store';

/** Subscribe to store */
function useStore<T>(selector: (state: PlayerStore) => T): T {
  return useSyncExternalStore(
    usePlayerStore.subscribe,
    () => selector(usePlayerStore.getState()),
    () => selector(usePlayerStore.getState())
  );
}

/** Player hook with all state and actions */
export function usePlayer() {
  const currentTrack = useStore(selectCurrentTrack);
  const queue = useStore(selectQueue);
  const queueIndex = useStore(selectQueueIndex);
  const state = useStore(selectPlaybackState);
  const currentTime = useStore(selectCurrentTime);
  const duration = useStore(selectDuration);
  const volume = useStore(selectVolume);
  const muted = useStore(selectMuted);
  const repeat = useStore(selectRepeat);
  const shuffle = useStore(selectShuffle);
  const playbackRate = useStore(selectPlaybackRate);
  const error = useStore(selectError);
  const loading = useStore(selectLoading);
  const progress = useStore(selectProgress);
  const formattedTime = useMemo(
    () => selectFormattedTime(usePlayerStore.getState()),
    [currentTime, duration]
  );

  const actions = usePlayerStore.getState();

  return {
    // State
    currentTrack,
    queue,
    queueIndex,
    state,
    currentTime,
    duration,
    volume,
    muted,
    repeat,
    shuffle,
    playbackRate,
    error,
    loading,
    progress,
    formattedTime,

    // Computed
    isPlaying: state === 'playing',
    isPaused: state === 'paused',
    isLoading: loading,
    hasError: Boolean(error),
    canPlayNext: queue.length > 0 && queueIndex < queue.length - 1,
    canPlayPrevious: queue.length > 0 && queueIndex > 0,

    // Actions
    ...actions
  };
}

/** Hook for current track only */
export function useCurrentTrack() {
  return useStore(selectCurrentTrack);
}

/** Hook for playback state */
export function usePlaybackState() {
  return useStore(selectPlaybackState);
}

/** Hook for progress */
export function useProgress() {
  const progress = useStore(selectProgress);
  const currentTime = useStore(selectCurrentTime);
  const duration = useStore(selectDuration);
  const formattedTime = useMemo(
    () => selectFormattedTime(usePlayerStore.getState()),
    [currentTime, duration]
  );

  return { progress, currentTime, duration, formattedTime };
}

/** Hook for volume */
export function useVolume() {
  const volume = useStore(selectVolume);
  const muted = useStore(selectMuted);
  const setVolume = usePlayerStore.getState().setVolume;
  const toggleMute = usePlayerStore.getState().toggleMute;

  return { volume, muted, setVolume, toggleMute };
}

/** Hook for queue */
export function useQueue() {
  const queue = useStore(selectQueue);
  const queueIndex = useStore(selectQueueIndex);
  const addToQueue = usePlayerStore.getState().addToQueue;
  const addMultipleToQueue = usePlayerStore.getState().addMultipleToQueue;
  const removeFromQueue = usePlayerStore.getState().removeFromQueue;
  const clearQueue = usePlayerStore.getState().clearQueue;
  const reorderQueue = usePlayerStore.getState().reorderQueue;
  const setQueue = usePlayerStore.getState().setQueue;

  return {
    queue,
    queueIndex,
    addToQueue,
    addMultipleToQueue,
    removeFromQueue,
    clearQueue,
    reorderQueue,
    setQueue,
    length: queue.length,
    isEmpty: queue.length === 0
  };
}

/** Hook for playback controls */
export function usePlaybackControls() {
  const play = usePlayerStore.getState().play;
  const pause = usePlayerStore.getState().pause;
  const togglePlay = usePlayerStore.getState().togglePlay;
  const stop = usePlayerStore.getState().stop;
  const next = usePlayerStore.getState().next;
  const previous = usePlayerStore.getState().previous;
  const seek = usePlayerStore.getState().seek;
  const seekBy = usePlayerStore.getState().seekBy;
  const setRepeat = usePlayerStore.getState().setRepeat;
  const toggleShuffle = usePlayerStore.getState().toggleShuffle;
  const setPlaybackRate = usePlayerStore.getState().setPlaybackRate;

  const state = useStore(selectPlaybackState);
  const repeat = useStore(selectRepeat);
  const shuffle = useStore(selectShuffle);
  const playbackRate = useStore(selectPlaybackRate);

  return {
    play,
    pause,
    togglePlay,
    stop,
    next,
    previous,
    seek,
    seekBy,
    setRepeat,
    toggleShuffle,
    setPlaybackRate,
    state,
    repeat,
    shuffle,
    playbackRate,
    isPlaying: state === 'playing'
  };
}

/** Hook for creating playable track from library item */
export function useCreatePlayableTrack() {
  const createObjectURL = (file: File): string => URL.createObjectURL(file);
  const revokeObjectURL = (url: string): void => URL.revokeObjectURL(url);

  const createTrack = (item: {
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
  }): PlayableTrack => {
    let objectUrl: string | undefined;
    if (item.file) {
      objectUrl = createObjectURL(item.file);
    }

    return {
      id: item.id,
      title: item.title,
      artist: item.artist,
      album: item.album,
      albumId: item.albumId,
      artistId: item.artistId,
      duration: item.duration as TimeSeconds,
      artworkUrl: item.artworkUrl,
      audioUrl: item.audioUrl,
      format: item.format as PlayableTrack['format'],
      file: item.file,
      objectUrl
    };
  };

  return { createTrack, createObjectURL, revokeObjectURL };
}