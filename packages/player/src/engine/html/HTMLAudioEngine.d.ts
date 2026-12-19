/**
 * HTMLAudioElement Engine Implementation
 * Simple, reliable audio playback using native HTML5 audio
 */
import type { AudioEngine, AudioEngineEvent, AudioEngineListener, PlayableTrack, PlayerConfig, TimeSeconds, VolumeLevel } from '../types';
/** HTML Audio Engine */
export declare class HTMLAudioEngine implements AudioEngine {
    readonly type: "html";
    private audio;
    private nextAudio;
    private listeners;
    private config;
    private currentTrack;
    private preloadedTrack;
    private destroyed;
    private _volume;
    private _muted;
    private _playbackRate;
    private _crossfadeDuration;
    private crossfadeInterval;
    constructor(config: PlayerConfig);
    initialize(): Promise<void>;
    private createAudioElement;
    private ensureAudio;
    load(track: PlayableTrack): Promise<void>;
    play(): Promise<void>;
    pause(): void;
    stop(): void;
    seek(time: TimeSeconds): void;
    getCurrentTime(): TimeSeconds;
    getDuration(): TimeSeconds;
    setVolume(volume: VolumeLevel): void;
    getVolume(): VolumeLevel;
    setMuted(muted: boolean): void;
    getMuted(): boolean;
    setPlaybackRate(rate: number): void;
    getPlaybackRate(): number;
    setCrossfade(duration: TimeSeconds): void;
    preloadNext(track: PlayableTrack): Promise<void>;
    private handleEnded;
    private startCrossfade;
    on(event: AudioEngineEvent, listener: AudioEngineListener): void;
    off(event: AudioEngineEvent, listener: AudioEngineListener): void;
    private emit;
    destroy(): void;
}
/** Factory for HTML Audio Engine */
export declare const createHTMLAudioEngine: (config: PlayerConfig) => AudioEngine;
//# sourceMappingURL=HTMLAudioEngine.d.ts.map