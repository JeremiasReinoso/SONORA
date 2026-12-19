/**
 * HTMLAudioElement Engine Implementation
 * Simple, reliable audio playback using native HTML5 audio
 */

import type {
  AudioEngine,
  AudioEngineEvent,
  AudioEngineListener,
  PlayableTrack,
  PlayerConfig,
  TimeSeconds,
  VolumeLevel
} from '../types';

/** HTML Audio Engine */
export class HTMLAudioEngine implements AudioEngine {
  readonly type = 'html' as const;

  private audio: HTMLAudioElement | null = null;
  private nextAudio: HTMLAudioElement | null = null;
  private listeners: Map<AudioEngineEvent, Set<AudioEngineListener>> = new Map();
  private config: PlayerConfig;
  private currentTrack: PlayableTrack | null = null;
  private preloadedTrack: PlayableTrack | null = null;
  private destroyed = false;
  private _volume: VolumeLevel = 1 as VolumeLevel;
  private _muted = false;
  private _playbackRate = 1;
  private _crossfadeDuration: TimeSeconds = 0 as TimeSeconds;
  private crossfadeInterval: ReturnType<typeof setInterval> | null = null;

  constructor(config: PlayerConfig) {
    this.config = config;
    this._volume = config.defaultVolume;
    this._crossfadeDuration = config.crossfadeDuration;
  }

  async initialize(): Promise<void> {
    if (typeof window === 'undefined') return;
    this.createAudioElement();
  }

  private createAudioElement(): HTMLAudioElement {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = this._muted ? 0 : this._volume;
    audio.playbackRate = this._playbackRate;

    // Event handlers
    audio.addEventListener('play', () => this.emit('play'));
    audio.addEventListener('pause', () => this.emit('pause'));
    audio.addEventListener('ended', () => this.handleEnded());
    audio.addEventListener('timeupdate', () => this.emit('timeupdate'));
    audio.addEventListener('loadedmetadata', () => this.emit('loadedmetadata'));
    audio.addEventListener('error', (e) => this.emit('error', e));
    audio.addEventListener('waiting', () => this.emit('waiting'));
    audio.addEventListener('canplay', () => this.emit('canplay'));
    audio.addEventListener('stalled', () => this.emit('stalled'));
    audio.addEventListener('volumechange', () => this.emit('volumechange'));
    audio.addEventListener('ratechange', () => this.emit('ratechange'));

    return audio;
  }

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      this.audio = this.createAudioElement();
    }
    return this.audio;
  }

  async load(track: PlayableTrack): Promise<void> {
    if (this.destroyed) throw new Error('Engine destroyed');

    const audio = this.ensureAudio();
    this.currentTrack = track;

    // Revoke previous object URL if exists
    if (audio.src && audio.src.startsWith('blob:')) {
      URL.revokeObjectURL(audio.src);
    }

    // Set new source
    if (track.objectUrl) {
      audio.src = track.objectUrl;
    } else {
      audio.src = track.audioUrl;
    }

    audio.load();

    return new Promise((resolve, reject) => {
      const onCanPlay = () => {
        audio.removeEventListener('canplay', onCanPlay);
        audio.removeEventListener('error', onError);
        resolve();
      };

      const onError = (e: Event) => {
        audio.removeEventListener('canplay', onCanPlay);
        audio.removeEventListener('error', onError);
        const error = audio.error?.message || 'Error cargando audio';
        this.emit('error', new Error(error));
        reject(new Error(error));
      };

      audio.addEventListener('canplay', onCanPlay);
      audio.addEventListener('error', onError);
    });
  }

  async play(): Promise<void> {
    if (this.destroyed) return;

    const audio = this.ensureAudio();

    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        // Autoplay blocked - user interaction required
        this.emit('error', new Error('Autoplay bloqueado: se requiere interacción del usuario'));
      }
      throw error;
    }
  }

  pause(): void {
    this.ensureAudio().pause();
  }

  stop(): void {
    const audio = this.ensureAudio();
    audio.pause();
    audio.currentTime = 0;
  }

  seek(time: TimeSeconds): void {
    const audio = this.ensureAudio();
    const duration = audio.duration || 0;
    audio.currentTime = Math.max(0, Math.min(time, duration));
  }

  getCurrentTime(): TimeSeconds {
    return this.ensureAudio().currentTime as TimeSeconds;
  }

  getDuration(): TimeSeconds {
    return (this.ensureAudio().duration || 0) as TimeSeconds;
  }

  setVolume(volume: VolumeLevel): void {
    this._volume = volume;
    const audio = this.ensureAudio();
    audio.volume = this._muted ? 0 : volume;

    if (this.nextAudio) {
      this.nextAudio.volume = this._muted ? 0 : volume;
    }
  }

  getVolume(): VolumeLevel {
    return this._volume;
  }

  setMuted(muted: boolean): void {
    this._muted = muted;
    const audio = this.ensureAudio();
    audio.volume = muted ? 0 : this._volume;

    if (this.nextAudio) {
      this.nextAudio.volume = muted ? 0 : this._volume;
    }
  }

  getMuted(): boolean {
    return this._muted;
  }

  setPlaybackRate(rate: number): void {
    this._playbackRate = Math.max(0.25, Math.min(4, rate));
    this.ensureAudio().playbackRate = this._playbackRate;
  }

  getPlaybackRate(): number {
    return this._playbackRate;
  }

  setCrossfade(duration: TimeSeconds): void {
    this._crossfadeDuration = duration;
  }

  async preloadNext(track: PlayableTrack): Promise<void> {
    if (!this.config.preloadNext || this.destroyed) return;

    this.preloadedTrack = track;
    this.nextAudio = new Audio();
    this.nextAudio.preload = 'auto';
    this.nextAudio.volume = this._muted ? 0 : this._volume;
    this.nextAudio.playbackRate = this._playbackRate;

    if (track.objectUrl) {
      this.nextAudio.src = track.objectUrl;
    } else {
      this.nextAudio.src = track.audioUrl;
    }

    this.nextAudio.load();

    return new Promise((resolve) => {
      const onLoad = () => {
        this.nextAudio?.removeEventListener('canplaythrough', onLoad);
        this.nextAudio?.removeEventListener('error', onError);
        resolve();
      };

      const onError = () => {
        this.nextAudio?.removeEventListener('canplaythrough', onLoad);
        this.nextAudio?.removeEventListener('error', onError);
        resolve(); // Don't reject, preload is optional
      };

      this.nextAudio?.addEventListener('canplaythrough', onLoad);
      this.nextAudio?.addEventListener('error', onError);
    });
  }

  private handleEnded(): void {
    if (this._crossfadeDuration > 0 && this.nextAudio && this.nextAudio.readyState >= 3) {
      this.startCrossfade();
    } else {
      this.emit('ended');
    }
  }

  private startCrossfade(): void {
    if (!this.audio || !this.nextAudio) return;

    const currentAudio = this.audio;
    const nextAudio = this.nextAudio;
    const duration = this._crossfadeDuration * 1000; // Convert to ms
    const steps = 20;
    const stepDuration = duration / steps;
    let step = 0;

    // Start playing next audio
    nextAudio.currentTime = 0;
    nextAudio.volume = 0;
    nextAudio.play().catch(() => {});

    this.crossfadeInterval = setInterval(() => {
      step++;
      const progress = step / steps;

      currentAudio.volume = this._muted ? 0 : this._volume * (1 - progress);
      nextAudio.volume = this._muted ? 0 : this._volume * progress;

      if (step >= steps) {
        if (this.crossfadeInterval) {
          clearInterval(this.crossfadeInterval);
          this.crossfadeInterval = null;
        }

        // Swap audio elements
        currentAudio.pause();
        if (currentAudio.src.startsWith('blob:')) {
          URL.revokeObjectURL(currentAudio.src);
        }

        this.audio = nextAudio;
        this.nextAudio = null;
        this.emit('ended');
      }
    }, stepDuration);
  }

  on(event: AudioEngineEvent, listener: AudioEngineListener): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(listener);
  }

  off(event: AudioEngineEvent, listener: AudioEngineListener): void {
    this.listeners.get(event)?.delete(listener);
  }

  private emit(event: AudioEngineEvent, data?: unknown): void {
    this.listeners.get(event)?.forEach((listener) => {
      try {
        listener(data);
      } catch (error) {
        console.error(`Error in ${event} listener:`, error);
      }
    });
  }

  destroy(): void {
    this.destroyed = true;

    if (this.crossfadeInterval) {
      clearInterval(this.crossfadeInterval);
      this.crossfadeInterval = null;
    }

    if (this.audio) {
      this.audio.pause();
      if (this.audio.src.startsWith('blob:')) {
        URL.revokeObjectURL(this.audio.src);
      }
      this.audio = null;
    }

    if (this.nextAudio) {
      this.nextAudio.pause();
      if (this.nextAudio.src.startsWith('blob:')) {
        URL.revokeObjectURL(this.nextAudio.src);
      }
      this.nextAudio = null;
    }

    this.listeners.clear();
    this.currentTrack = null;
    this.preloadedTrack = null;
  }
}

/** Factory for HTML Audio Engine */
export const createHTMLAudioEngine = (config: PlayerConfig): AudioEngine => {
  return new HTMLAudioEngine(config);
};