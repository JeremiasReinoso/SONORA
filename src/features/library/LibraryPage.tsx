/**
 * Library Page - Main Library View
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Music,
  Album,
  Users,
  Heart,
  ListMusic,
  Plus,
  Upload,
  Grid,
  List,
  Filter,
  Search,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import { Button, Input, Tabs, TabItem, Dropdown, DropdownItem } from '@sonora/ui';
import { MediaCardSkeleton, TrackRowSkeleton } from '@sonora/ui';

const TABS: { id: string; label: string; icon: React.ReactNode }[] = [
  { id: 'tracks', label: 'Canciones', icon: <Music size={18} /> },
  { id: 'albums', label: 'Álbumes', icon: <Album size={18} /> },
  { id: 'artists', label: 'Artistas', icon: <Users size={18} /> },
  { id: 'playlists', label: 'Listas', icon: <ListMusic size={18} /> },
  { id: 'favorites', label: 'Favoritos', icon: <Heart size={18} /> }
];

const SORT_OPTIONS = [
  { value: 'title', label: 'Título' },
  { value: 'artist', label: 'Artista' },
  { value: 'album', label: 'Álbum' },
  { value: 'dateAdded', label: 'Fecha añadida' },
  { value: 'duration', label: 'Duración' }
];

const MOCK_TRACKS = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  title: `Canción ${i + 1}`,
  artist: `Artista ${(i % 4) + 1}`,
  album: `Álbum ${(i % 3) + 1}`,
  duration: 180 + i * 10,
  artwork: '/placeholder-album.svg'
}));

const MOCK_ALBUMS = Array.from({ length: 8 }, (_, i) => ({
  id: String(i + 1),
  title: `Álbum ${i + 1}`,
  artist: `Artista ${(i % 4) + 1}`,
  year: 2024,
  trackCount: 10 + i,
  artwork: '/placeholder-album.svg'
}));

const MOCK_ARTISTS = Array.from({ length: 6 }, (_, i) => ({
  id: String(i + 1),
  name: `Artista ${i + 1}`,
  genre: ['Indie', 'Electrónica', 'Rock', 'Pop'][i % 4],
  followers: `${(i + 1) * 10}.${i}K`,
  artwork: '/placeholder-artist.svg'
}));

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function LibraryHeader() {
  return (
    <header className="page-header flex flex-col gap-4">
      <div>
        <h1 className="page-title">Mi biblioteca</h1>
        <p className="page-subtitle">Tu música local y artistas guardados</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative max-sm:hidden">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={20} />
          <Input
            placeholder="Filtrar biblioteca..."
            className="pl-10"
            leftIcon={<Search size={20} />}
          />
        </div>
        <Button variant="secondary" leftIcon={<Plus size={18} />} asChild>
          <Link to="/library/import">Importar música</Link>
        </Button>
        <Button variant="ghost" aria-label="Más opciones">
          <MoreVertical size={20} />
        </Button>
      </div>
    </header>
  );
}

function TracksTab() {
  const [sortBy, setSortBy] = useState('dateAdded');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <label htmlFor="sort-tracks" className="text-sm text-tertiary">Ordenar por:</label>
          <select
            id="sort-tracks"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="form-input form-input-sm py-1.5 px-3 text-sm w-auto"
          >
            {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
          <button
            type="button"
            onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
            className="btn btn-ghost btn-sm p-1"
            aria-label={sortDir === 'asc' ? 'Orden descendente' : 'Orden ascendente'}
          >
            {sortDir === 'asc' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6"/></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            )}
          </button>
        </div>
        <div className="flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 rounded-l ${viewMode === 'table' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`}
            aria-label="Vista tabla"
          >
            <List size={16} />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1.5 rounded-r ${viewMode === 'grid' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`}
            aria-label="Vista cuadrícula"
          >
            <Grid size={16} />
          </button>
        </div>
      </div>

      {viewMode === 'table' ? (
        <div className="overflow-x-auto">
          <table className="w-full" role="table">
            <thead>
              <tr className="border-b border-neutral-300 dark:border-neutral-700">
                <th className="text-left py-2 px-3 font-semibold text-secondary">#</th>
                <th className="text-left py-2 px-3 font-semibold text-secondary">TÍTULO</th>
                <th className="text-left py-2 px-3 font-semibold text-secondary hidden sm:table-cell">ARTISTA</th>
                <th className="text-left py-2 px-3 font-semibold text-secondary hidden md:table-cell">ÁLBUM</th>
                <th className="text-right py-2 px-3 font-semibold text-secondary">DURACIÓN</th>
                <th className="text-right py-2 px-3 font-semibold text-secondary">ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_TRACKS.map((track, i) => (
                <tr key={track.id} className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900">
                  <td className="py-2 px-3 text-tertiary font-mono">{i + 1}</td>
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-3">
                      <img src={track.artwork} alt="" className="w-10 h-10 rounded object-cover" />
                      <div>
                        <p className="font-medium text-primary truncate max-w-xs">{track.title}</p>
                        <p className="text-sm text-tertiary truncate max-w-xs">{track.artist}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2 px-3 hidden sm:table-cell text-secondary truncate max-w-xs">{track.artist}</td>
                  <td className="py-2 px-3 hidden md:table-cell text-tertiary truncate max-w-xs">{track.album}</td>
                  <td className="py-2 px-3 text-right text-tertiary font-mono">{formatDuration(track.duration)}</td>
                  <td className="py-2 px-3 text-right">
                    <Dropdown
                      trigger={<button className="btn btn-ghost btn-sm p-1" aria-label="Más opciones"><MoreVertical size={16} /></button>}
                      items={[
                        { id: 'play', label: 'Reproducir', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>, onClick: () => {} },
                        { id: 'queue', label: 'Añadir a la cola', icon: <ListMusic size={14} />, onClick: () => {} },
                        { id: 'playlist', label: 'Añadir a lista', icon: <Plus size={14} />, onClick: () => {} },
                        { id: 'favorite', label: 'Favorito', icon: <Heart size={14} />, onClick: () => {} },
                        { id: 'info', label: 'Información', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>, onClick: () => {} }
                      ]}
                      align="right"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {MOCK_TRACKS.map(track => (
            <MediaCard key={track.id} item={track} type="album" />
          ))}
        </div>
      )}
    </div>
  );
}

function AlbumsTab() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {MOCK_ALBUMS.map(album => (
        <MediaCard key={album.id} item={album} type="album" />
      ))}
    </div>
  );
}

function ArtistsTab() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {MOCK_ARTISTS.map(artist => (
        <MediaCard key={artist.id} item={artist} type="artist" />
      ))}
    </div>
  );
}

function PlaylistsTab() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {Array.from({ length: 4 }, (_, i) => (
        <MediaCard
          key={i}
          item={{
            id: String(i + 1),
            name: `Playlist ${i + 1}`,
            description: 'Mi lista personalizada',
            trackCount: 20 + i * 5,
            artwork: '/placeholder-playlist.svg'
          }}
          type="playlist"
        />
      ))}
    </div>
  );
}

function FavoritesTab() {
  return (
    <div className="empty-state">
      <Heart className="empty-state-icon" size={64} />
      <h3 className="empty-state-title">No hay favoritos aún</h3>
      <p className="empty-state-message">Marca canciones, álbumes y artistas como favoritos para encontrarlos aquí.</p>
      <Button variant="primary" leftIcon={<Music size={18} />} asChild>
        <Link to="/explore">Explorar música</Link>
      </Button>
    </div>
  );
}

function MediaCard({ item, type }: { item: any; type: 'album' | 'artist' | 'playlist' }) {
  const isPlaylist = type === 'playlist';
  const isArtist = type === 'artist';

  return (
    <Link to={`/${type}s/${item.id}`} className="media-card group">
      <div className="relative">
        <img src={item.artwork} alt="" className="media-card-image" loading="lazy" />
        <button className="btn btn-primary absolute bottom-2 right-2 opacity-0 translate-y-2 transition-all duration-fast group-hover:opacity-100 group-hover:translate-y-0" aria-label={isPlaylist ? `Reproducir ${item.name}` : `Reproducir ${isArtist ? item.name : item.title}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
        </button>
        {isPlaylist && (
          <div className="absolute top-2 left-2">
            <span className="badge badge-primary badge-sm">{item.trackCount} canciones</span>
          </div>
        )}
      </div>
      <div className="media-card-content">
        <h3 className="media-card-title">{isArtist ? item.name : item.title || item.name}</h3>
        <p className="media-card-subtitle">
          {isPlaylist ? item.description : isArtist ? `${item.genre} · {item.followers} oyentes` : `${item.artist} · {item.year}`}
        </p>
      </div>
    </Link>
  );
}

// Need to import Link
import { Link } from 'react-router-dom';

export function LibraryPage() {
  const [activeTab, setActiveTab] = useState('tracks');

  const tabs: TabItem[] = TABS.map(tab => ({
    id: tab.id,
    label: tab.label,
    content: React.createElement(
      tab.id === 'tracks' ? TracksTab :
      tab.id === 'albums' ? AlbumsTab :
      tab.id === 'artists' ? ArtistsTab :
      tab.id === 'playlists' ? PlaylistsTab :
      FavoritesTab
    )
  }));

  return (
    <div className="page">
      <LibraryHeader />
      <Tabs items={tabs} defaultActive={activeTab} onChange={setActiveTab} variant="line" />
    </div>
  );
}