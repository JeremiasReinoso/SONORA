/**
 * Player Bar - Persistent bottom player
 * Neo-Brutalism design
 */

import React, { useRef, useCallback, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  ListMusic,
  Volume2,
  VolumeX,
  Music,
} from 'lucide-react';
import { usePlayer } from '@sonora/player';
import { formatTime } from '@sonora/shared';

function TrackArtwork({ src }: { src?: string }) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover border-2 border-[color:var(--border-primary)] shrink-0"
        loading="lazy"
      />
    );
  }
  return (
    <span className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 border-[color:var(--border-primary)] bg-[color:var(--accent-primary)] text-[#171717] shrink-0">
      <Music size={22} strokeWidth={2.5} />
    </span>
  );
}

function ControlButton({
  onClick,
  label,
  active,
  children,
}: {
  onClick?: () => void;
  label: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn btn-ghost btn-sm btn-icon ${active ? 'text-[#171717] bg-[color:var(--accent-primary)] border-[color:var(--border-primary)] shadow-[2px_2px_0_0_var(--shadow-color)]' : ''}`}
      aria-label={label}
      aria-pressed={active}
      title={label}
    >
      {children}
    </button>
  );
}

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
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    toggleMute,
    setRepeat,
    toggleShuffle,
  } = usePlayer();

  const progressRef = useRef<HTMLDivElement>(null);
  const [scrubbing, setScrubbing] = useState(false);

  // Handle progress bar click + drag
  const handleProgress = useCallback(
    (clientX: number) => {
      if (!progressRef.current || !duration) return;
      const rect = progressRef.current.getBoundingClientRect();
      const percentage = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      seek((percentage * duration) as never);
    },
    [duration, seek]
  );

  const handleProgressClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      handleProgress(e.clientX);
    },
    [handleProgress]
  );

  const handleProgressKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seek((Math.max(0, currentTime - 5)) as never);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        seek((Math.min(duration, currentTime + 5)) as never);
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    },
    [currentTime, duration, seek, togglePlay]
  );

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setVolume(parseFloat(e.target.value) as never);
    },
    [setVolume]
  );

  const cycleRepeat = useCallback(() => {
    setRepeat(repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off');
  }, [repeat, setRepeat]);

  const RepeatIcon = repeat === 'one' ? Repeat1 : Repeat;

  // ── Empty state ──
  if (!currentTrack) {
    return (
      <div className="player-bar flex items-center justify-center gap-3 px-4" role="region" aria-label="Reproductor">
        <span className="flex items-center justify-center w-10 h-10 rounded-lg border-2 border-dashed border-[color:var(--border-secondary)] text-[color:var(--text-tertiary)]">
          <Music size={20} strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-sm font-bold text-[color:var(--text-primary)]">Nada suena todavía</p>
          <p className="text-xs text-[color:var(--text-tertiary)]">
            Importa música o abre la biblioteca para empezar
          </p>
        </div>
      </div>
    );
  }

  const isPlaying = state === 'playing';
  const isLoading = state === 'loading';

  return (
    <div className="player-bar" role="region" aria-label="Reproductor de música">
      {/* Progress bar on top edge */}
      <div
        ref={progressRef}
        className="progress absolute top-0 left-0 right-0 rounded-none border-b-0"
        style={{ height: '6px', cursor: 'pointer' }}
        onClick={handleProgressClick}
        role="slider"
        aria-label="Progreso de reproducción"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        tabIndex={0}
        onKeyDown={handleProgressKeyDown}
      >
        <div className="progress-bar" style={{ width: `${progress * 100}%` }} />
      </div>

      <div className="flex h-full items-center gap-3 px-3 sm:px-5">
        {/* ── Track info ── */}
        <div className="flex items-center gap-3 min-w-0 w-[30%] max-w-xs shrink">
          <TrackArtwork src={currentTrack.artworkUrl} />
          <div className="min-w-0 hidden sm:block">
            <p className="font-bold text-sm text-[color:var(--text-primary)] truncate leading-tight">
              {currentTrack.title}
            </p>
            <p className="text-xs font-medium text-[color:var(--text-tertiary)] truncate mt-0.5">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* ── Transport controls ── */}
        <div className="flex flex-col items-center justify-center flex-1 gap-1">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <ControlButton onClick={toggleShuffle} label="Aleatorio" active={shuffle}>
              <Shuffle size={17} strokeWidth={2.5} />
            </ControlButton>

            <ControlButton onClick={previous} label="Canción anterior">
              <SkipBack size={20} strokeWidth={2.5} fill="currentColor" />
            </ControlButton>

            <button
              type="button"
              onClick={togglePlay}
              className="btn btn-primary btn-icon w-11 h-11 sm:w-12 sm:h-12"
              aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
              title={isPlaying ? 'Pausar' : 'Reproducir'}
            >
              {isLoading ? (
                <span className="animate-spin">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                </span>
              ) : isPlaying ? (
                <Pause size={22} strokeWidth={2.5} fill="currentColor" />
              ) : (
                <Play size={22} strokeWidth={2.5} fill="currentColor" className="ml-0.5" />
              )}
            </button>

            <ControlButton onClick={next} label="Canción siguiente">
              <SkipForward size={20} strokeWidth={2.5} fill="currentColor" />
            </ControlButton>

            <ControlButton
              onClick={cycleRepeat}
              label={`Repetir: ${repeat === 'off' ? 'desactivado' : repeat === 'all' ? 'toda la cola' : 'una canción'}`}
              active={repeat !== 'off'}
            >
              <RepeatIcon size={17} strokeWidth={2.5} />
            </ControlButton>
          </div>

          {/* Time — mobile */}
          <div className="flex sm:hidden items-center gap-1.5 text-[0.6875rem] font-bold text-[color:var(--text-tertiary)] font-mono">
            <span>{formatTime(currentTime as never)}</span>
            <span aria-hidden="true">/</span>
            <span>{formatTime(duration as never)}</span>
          </div>
        </div>

        {/* ── Volume & queue ── */}
        <div className="flex items-center justify-end gap-2 w-[30%] max-w-xs shrink">
          {/* Time — desktop */}
          <span className="hidden sm:inline text-xs font-bold text-[color:var(--text-tertiary)] font-mono tabular-nums mr-1">
            {formatTime(currentTime as never)} / {formatTime(duration as never)}
          </span>

          <ControlButton onClick={toggleMute} label={muted ? 'Activar sonido' : 'Silenciar'} active={muted}>
            {muted || volume === 0 ? <VolumeX size={18} strokeWidth={2.5} /> : <Volume2 size={18} strokeWidth={2.5} />}
          </ControlButton>

          <input
            type="range"
            className="slider hidden md:block w-20 lg:w-24"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Volumen"
          />

          <ControlButton onClick={next} label="Cola de reproducción">
            <ListMusic size={18} strokeWidth={2.5} />
          </ControlButton>
        </div>
      </div>
    </div>
  );
}