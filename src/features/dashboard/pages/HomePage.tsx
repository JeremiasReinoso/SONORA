/**
 * Home Page - Musical Dashboard
 * Neo-Brutalism design
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Zap,
  ListMusic,
  Music,
  Upload,
  ChevronRight,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { usePlayer } from '@sonora/player';
import type { TimeSeconds } from '@sonora/shared';

// ─────────────────────────────────────────────────────────────
// Demo data (fictitious, clearly separated from real data).
// audioUrl points to a real, freely distributable demo file in
// /public/audio so the player genuinely plays audio.
// ─────────────────────────────────────────────────────────────

const DEMO_AUDIO = '/audio/silence.wav';

const RECENTLY_PLAYED = [
  { id: '1', title: 'Midnight Dreams', artist: 'Luna Wave', album: 'Nocturnal', artwork: '/placeholder-album.svg', duration: 1 as TimeSeconds },
  { id: '2', title: 'Neon Streets', artist: 'Synth Rider', album: 'Electric Pulse', artwork: '/placeholder-album.svg', duration: 1 as TimeSeconds },
  { id: '3', title: 'Ocean Breeze', artist: 'Coastal Vibes', album: 'Summer Memories', artwork: '/placeholder-album.svg', duration: 1 as TimeSeconds },
  { id: '4', title: 'Mountain High', artist: 'Peak Sound', album: 'Elevation', artwork: '/placeholder-album.svg', duration: 1 as TimeSeconds },
];

const FEATURED_ALBUMS = [
  { id: '1', title: 'Nocturnal', artist: 'Luna Wave', year: 2024, artwork: '/placeholder-album.svg' },
  { id: '2', title: 'Electric Pulse', artist: 'Synth Rider', year: 2024, artwork: '/placeholder-album.svg' },
  { id: '3', title: 'Summer Memories', artist: 'Coastal Vibes', year: 2023, artwork: '/placeholder-album.svg' },
  { id: '4', title: 'Elevation', artist: 'Peak Sound', year: 2024, artwork: '/placeholder-album.svg' },
  { id: '5', title: 'Digital Dreams', artist: 'Cyber Soul', year: 2023, artwork: '/placeholder-album.svg' },
  { id: '6', title: 'Analog Heart', artist: 'Vintage Wave', year: 2024, artwork: '/placeholder-album.svg' },
];

const INDEPENDENT_ARTISTS = [
  { id: '1', name: 'Luna Wave', genre: 'Dream Pop', followers: '12.5K', artwork: '/placeholder-artist.svg' },
  { id: '2', name: 'Synth Rider', genre: 'Synthwave', followers: '8.2K', artwork: '/placeholder-artist.svg' },
  { id: '3', name: 'Coastal Vibes', genre: 'Indie Folk', followers: '15.1K', artwork: '/placeholder-artist.svg' },
  { id: '4', name: 'Peak Sound', genre: 'Ambient', followers: '6.7K', artwork: '/placeholder-artist.svg' },
];

const PLAYLISTS = [
  { id: '1', name: 'Chill Vibes', description: 'Relajación total', trackCount: 50, artwork: '/placeholder-playlist.svg' },
  { id: '2', name: 'Workout Energy', description: 'Para entrenar', trackCount: 35, artwork: '/placeholder-playlist.svg' },
  { id: '3', name: 'Focus Flow', description: 'Concentración profunda', trackCount: 42, artwork: '/placeholder-playlist.svg' },
  { id: '4', name: 'Late Night', description: 'Noches de insomnio', trackCount: 28, artwork: '/placeholder-playlist.svg' },
];

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

function formatDuration(seconds: TimeSeconds): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ─────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────

function SectionHeader({ title, action, href }: { title: string; action?: string; href?: string }) {
  return (
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
      {action && href && (
        <Link
          to={href}
          className="inline-flex items-center gap-1 text-sm font-bold text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] transition-colors duration-fast border-b-2 border-transparent hover:border-[color:var(--accent-primary)] pb-0.5"
        >
          {action}
          <ChevronRight size={16} strokeWidth={3} />
        </Link>
      )}
    </div>
  );
}

interface MediaItem {
  id: string;
  title?: string;
  name?: string;
  artist?: string;
  genre?: string;
  followers?: string;
  description?: string;
  trackCount?: number;
  artwork: string;
}

function MediaCard({ item, type, onPlay }: { item: MediaItem; type: 'album' | 'artist' | 'playlist'; onPlay?: () => void }) {
  const isArtist = type === 'artist';
  const isPlaylist = type === 'playlist';
  const title = isArtist ? item.name : item.title ?? item.name ?? '';
  const subtitle = isArtist
    ? `${item.genre} · ${item.followers} seguidores`
    : isPlaylist
      ? item.description
      : item.artist;

  return (
    <Link to={`/${type}s/${item.id}`} className="media-card group">
      <div className="relative">
        <img src={item.artwork} alt="" className="media-card-image" loading="lazy" />
        {onPlay && (
          <button
            className="btn btn-primary btn-icon play-overlay-btn absolute bottom-3 right-3"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPlay(); }}
            aria-label={isArtist ? `Reproducir ${item.name}` : `Reproducir ${title}`}
          >
            <Play size={18} fill="currentColor" />
          </button>
        )}
        {isPlaylist && item.trackCount !== undefined && (
          <span className="badge badge-primary absolute top-3 left-3">
            <ListMusic size={12} strokeWidth={3} />
            {item.trackCount}
          </span>
        )}
        {isArtist && (
          <span className="badge badge-secondary absolute top-3 left-3">
            {item.genre}
          </span>
        )}
      </div>
      <div className="media-card-content">
        <h3 className="media-card-title">{title}</h3>
        <p className="media-card-subtitle">{subtitle}</p>
      </div>
    </Link>
  );
}

function QuickAccessCard({
  to,
  icon,
  title,
  subtitle,
  variant,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  variant: 'primary' | 'secondary';
}) {
  const isPrimary = variant === 'primary';
  return (
    <Link
      to={to}
      className={`group flex items-center gap-4 p-5 min-h-[6.5rem] rounded-xl border-2 border-[color:var(--border-primary)] transition-all duration-fast hover:-translate-y-1 active:translate-y-0.5 ${
        isPrimary
          ? 'bg-[color:var(--accent-primary)] text-[#171717] shadow-[6px_6px_0_0_var(--shadow-color)] hover:shadow-[9px_9px_0_0_var(--shadow-color)]'
          : 'bg-[color:var(--bg-secondary)] text-[color:var(--text-primary)] shadow-[6px_6px_0_0_var(--shadow-color)] hover:shadow-[9px_9px_0_0_var(--shadow-color)]'
      }`}
    >
      <span
        className={`flex items-center justify-center w-14 h-14 shrink-0 rounded-lg border-2 border-[color:var(--border-primary)] ${
          isPrimary
            ? 'bg-[#171717] text-[color:var(--accent-primary)]'
            : 'bg-[color:var(--accent-primary)] text-[#171717]'
        }`}
      >
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-display font-bold text-base leading-tight">{title}</span>
        <span className={`block text-sm mt-1 ${isPrimary ? 'text-[#171717]/70' : 'text-[color:var(--text-tertiary)]'}`}>
          {subtitle}
        </span>
      </span>
      <ArrowRight
        size={20}
        strokeWidth={3}
        className="shrink-0 transition-transform duration-fast group-hover:translate-x-1"
      />
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────

export function HomePage() {
  return (
    <div className="page">
      {/* ── Hero ── */}
      <header className="hero-band relative overflow-hidden px-6 py-10 mb-10 sm:px-10 sm:py-12">
        {/* Decorative equalizer bars */}
        <div className="hidden sm:flex items-end gap-1.5 absolute right-10 top-1/2 -translate-y-1/2 h-24 opacity-90" aria-hidden="true">
          <span className="w-2.5 bg-[#171717] rounded-t-sm animate-[equalize-1_0.9s_ease-in-out_infinite]" style={{ height: '45%' }} />
          <span className="w-2.5 bg-[#171717] rounded-t-sm animate-[equalize-2_0.7s_ease-in-out_infinite]" style={{ height: '80%' }} />
          <span className="w-2.5 bg-[#171717] rounded-t-sm animate-[equalize-3_1.1s_ease-in-out_infinite]" style={{ height: '60%' }} />
          <span className="w-2.5 bg-[#171717] rounded-t-sm animate-[equalize-1_1.3s_ease-in-out_infinite]" style={{ height: '95%' }} />
          <span className="w-2.5 bg-[#171717] rounded-t-sm animate-[equalize-2_0.8s_ease-in-out_infinite]" style={{ height: '35%' }} />
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="badge badge-primary">
            <Sparkles size={12} strokeWidth={3} />
            Music belongs to you
          </span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] leading-[1.05] tracking-tight max-w-xl">
          Bienvenido a SONORA
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[#171717]/75 max-w-lg font-medium">
          Tu música, tus reglas. Sin rastreo, sin anuncios, sin perfiles comerciales.
        </p>
      </header>

      {/* ── Quick Access ── */}
      <section className="section">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <QuickAccessCard
            to="/library"
            variant="primary"
            icon={<Upload size={26} strokeWidth={2.5} />}
            title="Importar música local"
            subtitle="Selecciona tus archivos de audio"
          />
          <QuickAccessCard
            to="/explore"
            variant="secondary"
            icon={<Zap size={26} strokeWidth={2.5} />}
            title="Artistas independientes"
            subtitle="Descubre nueva música"
          />
          <QuickAccessCard
            to="/playlists"
            variant="secondary"
            icon={<ListMusic size={26} strokeWidth={2.5} />}
            title="Crear playlist"
            subtitle="Organiza tu música"
          />
        </div>
      </section>

      {/* ── Recently Played ── */}
      <section className="section">
        <SectionHeader title="Reproducción reciente" action="Ver todo" href="/library" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {RECENTLY_PLAYED.map((track) => (
            <MediaCard key={track.id} item={track} type="album" />
          ))}
        </div>
      </section>

      {/* ── Featured Albums ── */}
      <section className="section">
        <SectionHeader title="Álbumes destacados" action="Ver todos" href="/albums" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {FEATURED_ALBUMS.map((album) => (
            <MediaCard key={album.id} item={album} type="album" />
          ))}
        </div>
      </section>

      {/* ── Independent Artists ── */}
      <section className="section">
        <SectionHeader title="Artistas independientes" action="Ver todos" href="/artists" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {INDEPENDENT_ARTISTS.map((artist) => (
            <MediaCard key={artist.id} item={artist} type="artist" />
          ))}
        </div>
      </section>

      {/* ── Playlists ── */}
      <section className="section">
        <SectionHeader title="Tus listas de reproducción" action="Ver todas" href="/playlists" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {PLAYLISTS.map((playlist) => (
            <MediaCard key={playlist.id} item={playlist} type="playlist" />
          ))}
        </div>
      </section>

      {/* ── Demo Notice ── */}
      <section className="section">
        <div className="card card-flat flex items-start gap-4 p-5">
          <span className="flex items-center justify-center w-11 h-11 shrink-0 rounded-lg bg-[color:var(--accent-primary)] border-2 border-[color:var(--border-primary)] text-[#171717]">
            <Music size={22} strokeWidth={2.5} />
          </span>
          <div>
            <h3 className="font-display font-bold text-base text-[color:var(--text-primary)] mb-1">
              Contenido de demostración
            </h3>
            <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed">
              Los datos mostrados son ficticios y solo para demostración visual. Tu biblioteca
              real aparecerá aquí cuando importes música local o explores artistas independientes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}