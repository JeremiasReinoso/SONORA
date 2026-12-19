/**
 * Player Bar - Persistent bottom player
 */

import React, { useRef, useEffect, useCallback } from 'react';
import { usePlayer } from '@sonora/player';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  ListMusic,
  Volume2,
  VolumeX,
  Heart,
  HeartOff,
  MoreHorizontal
} from 'lucide-react';
import { Button, Slider, Tooltip } from '@sonora/ui';
import { formatTime } from '@sonora/shared';

export function PlayerBar() {
  const {
    currentTrack,
    state,
    currentTime,
    duration,
    volume,
    muted,
    repeat,
    shuffle,
    progress,
    formattedTime,
    play,
    pause,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    toggleMute,
    setRepeat,
    toggleShuffle
  } = usePlayer();

  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  // Handle progress bar click
  const handleProgressClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percentage = (e.clientX - rect.left) / rect.width;
    seek((percentage * duration) as any);
  }, [duration, seek]);

  // Handle volume slider
  const handleVolumeChange = useCallback((value: number) => {
    setVolume(value as any);
  }, [setVolume]);

  if (!currentTrack) {
    return (
      <div className="player-bar flex items-center justify-center" role="region" aria-label="Reproductor">
        <div className="text-tertiary text-sm">No hay nada reproduciéndose</div>
      </div>
    );
  }

  return (
    <div className="player-bar" role="region" aria-label="Reproductor de música">
      <div className="flex h-full items-center gap-4 px-4">
        {/* Track Info */}
        <div className="flex items-center gap-3 min-w-0 flex-shrink-0">
          <img
            src={currentTrack.artworkUrl || '/placeholder-album.jpg'}
            alt=""
            className="w-14 h-14 rounded object-cover flex-shrink-0"
            loading="lazy"
          />
          <div className="min-w-0">
            <p className="font-medium text-primary truncate">{currentTrack.title}</p>
            <p className="text-sm text-secondary truncate">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Favorite Button */}
        <Tooltip content="Añadir a favoritos" position="top">
          <Button
            variant="ghost"
            size="sm"
            className={currentTrack.favorite ? 'text-error' : ''}
            aria-label={currentTrack.favorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
            aria-pressed={currentTrack.favorite}
          >
            {currentTrack.favorite ? <Heart size={18} /> : <HeartOff size={18} />}
          </Button>
        </Tooltip>

        {/* Main Controls */}
        <div className="flex flex-col items-center flex-1 min-w-0">
          <div className="flex items-center gap-4">
            <Tooltip content="Aleatorio" position="top">
              <Button
                variant="ghost"
                size="sm"
                className={shuffle ? 'text-primary-400' : ''}
                onClick={toggleShuffle}
                aria-label="Aleatorio"
                aria-pressed={shuffle}
              >
                <Shuffle size={18} />
              </Button>
            </Tooltip>

            <Tooltip content="Anterior" position="top">
              <Button variant="ghost" size="md" onClick={previous} aria-label="Canción anterior">
                <SkipBack size={24} />
              </Button>
            </Tooltip>

            <Tooltip content={state === 'playing' ? 'Pausar' : 'Reproducir'} position="top">
              <Button
                variant="primary"
                size="lg"
                className="w-12 h-12"
                onClick={togglePlay}
                aria-label={state === 'playing' ? 'Pausar' : 'Reproducir'}
              >
                {state === 'playing' ? <Pause size={24} /> : <Play size={24} />}
              </Button>
            </Tooltip>

            <Tooltip content="Siguiente" position="top">
              <Button variant="ghost" size="md" onClick={next} aria-label="Canción siguiente">
                <SkipForward size={24} />
              </Button>
            </Tooltip>

            <Tooltip content={`Repetir: ${repeat === 'off' ? 'Desactivado' : repeat === 'all' ? 'Todo' : 'Uno'}`} position="top">
              <Button
                variant="ghost"
                size="sm"
                className={repeat !== 'off' ? 'text-primary-400' : ''}
                onClick={() => setRepeat(repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off')}
                aria-label={`Repetir: ${repeat}`}
                aria-pressed={repeat !== 'off'}
              >
                <Repeat size={18} />
              </Button>
            </Tooltip>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md mx-4 mt-2">
            <div
              ref={progressRef}
              className="progress relative h-1"
              onClick={handleProgressClick}
              role="slider"
              aria-label="Progreso de reproducción"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') seek((currentTime - 5) as any);
                else if (e.key === 'ArrowRight') seek((currentTime + 5) as any);
              }}
            >
              <div className="progress-bar-buffered absolute top-0 left-0 h-full rounded-full" style={{ width: '0%' }} />
              <div className="progress-bar absolute top-0 left-0 h-full rounded-full bg-primary-400" style={{ width: `${progress * 100}%` }} />
              <div className="progress-handle absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary-400 opacity-0 group-hover:opacity-100 transition-opacity" style={{ left: `${progress * 100}%` }} />
            </div>
            <div className="flex justify-between text-xs text-tertiary font-mono mt-1">
              <span>{formattedTime.current}</span>
              <span>{formattedTime.total}</span>
            </div>
          </div>
        </div>

        {/* Right Side - Volume & Queue */}
        <div className="flex items-center gap-3 min-w-0 flex-shrink-0">
          {/* Volume */}
          <div className="flex items-center gap-2">
            <Tooltip content={muted ? 'Activar sonido' : 'Silenciar'} position="top">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMute}
                aria-label={muted ? 'Activar sonido' : 'Silenciar'}
                aria-pressed={muted}
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </Button>
            </Tooltip>
            <div className="volume-slider hidden sm:block" style={{ width: '80px' }}>
              <Slider
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                min={0}
                max={1}
                step={0.05}
                aria-label="Volumen"
              />
            </div>
          </div>

          {/* Queue */}
          <Tooltip content="Cola de reproducción" position="top">
            <Button variant="ghost" size="sm" aria-label="Ver cola de reproducción">
              <ListMusic size={18} />
            </Button>
          </Tooltip>

          {/* More Options */}
          <Tooltip content="Más opciones" position="top">
            <Button variant="ghost" size="sm" aria-label="Más opciones">
              <MoreHorizontal size={18} />
            </Button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}