/**
 * Home Page - Musical Dashboard
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Plus,
  Clock,
  Zap,
  Heart,
  ListMusic,
  Album,
  Users,
  Music,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Button } from '@sonora/ui';
import type { TimeSeconds } from '@sonora/shared';

// Mock data for demonstration
const RECENTLY_PLAYED = [
  { id: '1', title: 'Midnight Dreams', artist: 'Luna Wave', album: 'Nocturnal', artwork: '/placeholder-album.jpg', duration: 180 as TimeSeconds },
  { id: '2', title: 'Neon Streets', artist: 'Synth Rider', album: 'Electric Pulse', artwork: '/placeholder-album.jpg', duration: 210 as TimeSeconds },
  { id: '3', title: 'Ocean Breeze', artist: 'Coastal Vibes', album: 'Summer Memories', artwork: '/placeholder-album.jpg', duration: 195 as TimeSeconds },
  { id: '4', title: 'Mountain High', artist: 'Peak Sound', album: 'Elevation', artwork: '/placeholder-album.jpg', duration: 240 as TimeSeconds }
];

const FEATURED_ALBUMS = [
  { id: '1', title: 'Nocturnal', artist: 'Luna Wave', year: 2024, artwork: '/placeholder-album.jpg' },
  { id: '2', title: 'Electric Pulse', artist: 'Synth Rider', year: 2024, artwork: '/placeholder-album.jpg' },
  { id: '3', title: 'Summer Memories', artist: 'Coastal Vibes', year: 2023, artwork: '/placeholder-album.jpg' },
  { id: '4', title: 'Elevation', artist: 'Peak Sound', year: 2024, artwork: '/placeholder-album.jpg' },
  { id: '5', title: 'Digital Dreams', artist: 'Cyber Soul', year: 2023, artwork: '/placeholder-album.jpg' },
  { id: '6', title: 'Analog Heart', artist: 'Vintage Wave', year: 2024, artwork: '/placeholder-album.jpg' }
];

const INDEPENDENT_ARTISTS = [
  { id: '1', name: 'Luna Wave', genre: 'Dream Pop', followers: '12.5K', artwork: '/placeholder-artist.jpg' },
  { id: '2', name: 'Synth Rider', genre: 'Synthwave', followers: '8.2K', artwork: '/placeholder-artist.jpg' },
  { id: '3', name: 'Coastal Vibes', genre: 'Indie Folk', followers: '15.1K', artwork: '/placeholder-artist.jpg' },
  { id: '4', name: 'Peak Sound', genre: 'Ambient', followers: '6.7K', artwork: '/placeholder-artist.jpg' }
];

const PLAYLISTS = [
  { id: '1', name: 'Chill Vibes', description: 'Relajación total', trackCount: 50, artwork: '/placeholder-playlist.jpg' },
  { id: '2', name: 'Workout Energy', description: 'Para entrenar', trackCount: 35, artwork: '/placeholder-playlist.jpg' },
  { id: '3', name: 'Focus Flow', description: 'Concentración profunda', trackCount: 42, artwork: '/placeholder-playlist.jpg' },
  { id: '4', name: 'Late Night', description: 'Noches de insomnio', trackCount: 28, artwork: '/placeholder-playlist.jpg' }
];

const NEW_RELEASES = [
  { id: '1', title: 'Starlight', artist: 'Nova', type: 'single', artwork: '/placeholder-album.jpg' },
  { id: '2', title: 'Echoes', artist: 'Reflection', type: 'album', artwork: '/placeholder-album.jpg' },
  { id: '3', title: 'Horizon', artist: 'Vista', type: 'ep', artwork: '/placeholder-album.jpg' },
  { id: '4', title: 'Pulse', artist: 'Rhythm', type: 'single', artwork: '/placeholder-album.jpg' }
];

function formatDuration(seconds: TimeSeconds): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function SectionHeader({ title, action, href }: { title: string; action?: string; href?: string }) {
  return (
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
      {action && href && (
        <Button variant="ghost" size="sm" asChild>
          <Link to={href} className="flex items-center gap-1">
            {action}
            <ChevronRight size={14} />
          </Link>
        </Button>
      )}
    </div>
  );
}

function MediaCard({ item, type, onPlay }: { item: any; type: 'album' | 'artist' | 'playlist' | 'track'; onPlay?: () => void }) {
  const isAlbum = type === 'album';
  const isArtist = type === 'artist';
  const isPlaylist = type === 'playlist';

  return (
    <Link
      to={`/${type}s/${item.id}`}
      className="media-card group"
      onClick={(e) => { e.preventDefault(); }}
    >
      <div className="relative">
        <img
          src={item.artwork}
          alt=""
          className="media-card-image"
          loading="lazy"
        />
        {(onPlay || isAlbum) && (
          <button
            className="btn btn-primary absolute bottom-2 right-2 opacity-0 translate-y-2 transition-all duration-fast group-hover:opacity-100 group-hover:translate-y-0"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPlay?.(); }}
            aria-label={isAlbum ? `Reproducir ${item.title}` : `Reproducir ${item.name}`}
          >
            <Play size={18} />
          </button>
        )}
        {isPlaylist && (
          <div className="absolute top-2 left-2">
            <span className="badge badge-primary badge-sm">
              <ListMusic size={10} className="mr-1" />
              {item.trackCount}
            </span>
          </div>
        )}
      </div>
      <div className="media-card-content">
        <h3 className="media-card-title">{isArtist ? item.name : item.title}</h3>
        <p className="media-card-subtitle">
          {isArtist ? `${item.genre} · {item.followers} seguidores` : item.artist}
        </p>
      </div>
    </Link>
  );
}

function TrackRow({ track, index }: { track: any; index: number }) {
  return (
    <div className="track-row">
      <span className="track-number">{index + 1}</span>
      <div className="track-info">
        <p className="track-title">{track.title}</p>
        <p className="track-artist">{track.artist}</p>
      </div>
      <span className="track-album hidden sm:block">{track.album}</span>
      <span className="track-duration">{formatDuration(track.duration)}</span>
      <div className="track-actions">
        <Button variant="ghost" size="sm" aria-label="Más opciones">
          <ExternalLink size={16} />
        </Button>
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Bienvenido a SONORA</h1>
        <p className="page-subtitle">Tu música, tus reglas. Sin rastreo, sin anuncios.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Button variant="primary" size="lg" className="h-20 justify-start gap-4" asChild>
          <Link to="/library">
            <Music size={24} />
            <div className="text-left">
              <p className="font-semibold">Importar música local</p>
              <p className="text-sm opacity-80">Arrastra tus archivos aquí</p>
            </div>
          </Link>
        </Button>
        <Button variant="secondary" size="lg" className="h-20 justify-start gap-4" asChild>
          <Link to="/explore">
            <Zap size={24} />
            <div className="text-left">
              <p className="font-semibold">Artistas independientes</p>
              <p className="text-sm opacity-80">Descubre nueva música</p>
            </div>
          </Link>
        </Button>
        <Button variant="secondary" size="lg" className="h-20 justify-start gap-4" asChild>
          <Link to="/playlists">
            <ListMusic size={24} />
            <div className="text-left">
              <p className="font-semibold">Crear playlist</p>
              <p className="text-sm opacity-80">Organiza tu música</p>
            </div>
          </Link>
        </Button>
      </div>

      {/* Recently Played */}
      <section className="section">
        <SectionHeader title="Reproducción reciente" action="Ver todo" href="/library/recent" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {RECENTLY_PLAYED.map((track, i) => (
            <MediaCard key={track.id} item={track} type="album" />
          ))}
        </div>
      </section>

      {/* Featured Albums */}
      <section className="section">
        <SectionHeader title="Álbumes destacados" action="Ver todos" href="/albums" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {FEATURED_ALBUMS.map((album) => (
            <MediaCard key={album.id} item={album} type="album" />
          ))}
        </div>
      </section>

      {/* Independent Artists */}
      <section className="section">
        <SectionHeader title="Artistas independientes" action="Ver todos" href="/artists" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INDEPENDENT_ARTISTS.map((artist) => (
            <MediaCard key={artist.id} item={artist} type="artist" />
          ))}
        </div>
      </section>

      {/* Playlists */}
      <section className="section">
        <SectionHeader title="Tus listas de reproducción" action="Ver todas" href="/playlists" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PLAYLISTS.map((playlist) => (
            <MediaCard key={playlist.id} item={playlist} type="playlist" />
          ))}
        </div>
      </section>

      {/* New Releases */}
      <section className="section">
        <SectionHeader title="Novedades musicales" action="Ver todas" href="/explore/new" />
        <div className="overflow-x-auto">
          <table className="w-full" role="table">
            <thead>
              <tr className="border-b border-neutral-300 dark:border-neutral-700">
                <th className="text-left py-3 px-4 font-semibold text-secondary">TÍTULO</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden md:table-cell">ARTISTA</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden lg:table-cell">TIPO</th>
                <th className="text-right py-3 px-4 font-semibold text-secondary">ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {NEW_RELEASES.map((release, i) => (
                <tr key={release.id} className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={release.artwork} alt="" className="w-10 h-10 rounded object-cover" />
                      <div>
                        <p className="font-medium text-primary">{release.title}</p>
                        <p className="text-sm text-tertiary">{release.artist}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell text-secondary">{release.artist}</td>
                  <td className="py-3 px-4 hidden lg:table-cell">
                    <span className="badge badge-secondary text-xs capitalize">{release.type}</span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Button variant="ghost" size="sm" aria-label={`Reproducir ${release.title}`}>
                      <Play size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Demo Notice */}
      <section className="section">
        <div className="card card-flat p-6 border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <Music size={20} className="text-primary-800 dark:text-primary-200" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1">Contenido de demostración</h3>
              <p className="text-secondary text-sm">
                Los datos mostrados arriba son ficticios y solo para demostración visual.
                Tu biblioteca real aparecerá aquí cuando importes música local o explores artistas independientes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}