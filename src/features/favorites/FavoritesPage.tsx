/**
 * Favorites Page
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Music, Album, Users, ListMusic, Grid, List, Filter, X } from 'lucide-react';
import { Button, Tabs, TabItem } from '@sonora/ui';

const TABS: { id: string; label: string; icon: React.ReactNode }[] = [
  { id: 'tracks', label: 'Canciones', icon: <Music size={18} /> },
  { id: 'albums', label: 'Álbumes', icon: <Album size={18} /> },
  { id: 'artists', label: 'Artistas', icon: <Users size={18} /> },
  { id: 'playlists', label: 'Listas', icon: <ListMusic size={18} /> }
];

const MOCK_FAVORITES = {
  tracks: Array.from({ length: 8 }, (_, i) => ({
    id: String(i + 1),
    title: `Canción favorita ${i + 1}`,
    artist: `Artista ${(i % 3) + 1}`,
    album: `Álbum ${(i % 2) + 1}`,
    duration: 180 + i * 15,
    artwork: '/placeholder-album.svg',
    addedAt: Date.now() - i * 86400000
  })),
  albums: Array.from({ length: 6 }, (_, i) => ({
    id: String(i + 1),
    title: `Álbum favorito ${i + 1}`,
    artist: `Artista ${(i % 3) + 1}`,
    year: 2024,
    trackCount: 10 + i,
    artwork: '/placeholder-album.svg',
    addedAt: Date.now() - i * 86400000
  })),
  artists: Array.from({ length: 4 }, (_, i) => ({
    id: String(i + 1),
    name: `Artista favorito ${i + 1}`,
    genre: ['Indie', 'Electrónica', 'Rock', 'Pop'][i % 4],
    followers: `${(i + 1) * 15}.${i}K`,
    artwork: '/placeholder-artist.svg',
    addedAt: Date.now() - i * 86400000
  })),
  playlists: Array.from({ length: 3 }, (_, i) => ({
    id: String(i + 1),
    name: `Playlist favorita ${i + 1}`,
    description: 'Mi lista favorita',
    trackCount: 20 + i * 10,
    artwork: '/placeholder-playlist.svg',
    addedAt: Date.now() - i * 86400000
  }))
};

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}

function TracksTab() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full" role="table">
        <thead>
          <tr className="border-b border-neutral-300 dark:border-neutral-700">
            <th className="text-left py-2 px-3 font-semibold text-secondary">TÍTULO</th>
            <th className="text-left py-2 px-3 font-semibold text-secondary hidden sm:table-cell">ARTISTA</th>
            <th className="text-left py-2 px-3 font-semibold text-secondary hidden md:table-cell">ÁLBUM</th>
            <th className="text-right py-2 px-3 font-semibold text-secondary">AÑADIDO</th>
            <th className="text-right py-2 px-3 font-semibold text-secondary">DURACIÓN</th>
            <th className="text-right py-2 px-3 font-semibold text-secondary">ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_FAVORITES.tracks.map((track, i) => (
            <tr key={track.id} className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900">
              <td className="py-2 px-3">
                <Link to={`/tracks/${track.id}`} className="flex items-center gap-3">
                  <img src={track.artwork} alt="" className="w-10 h-10 rounded object-cover" />
                  <div>
                    <p className="font-medium text-primary truncate max-w-xs">{track.title}</p>
                    <p className="text-sm text-tertiary truncate max-w-xs">{track.artist}</p>
                  </div>
                </Link>
              </td>
              <td className="py-2 px-3 hidden sm:table-cell text-secondary">{track.artist}</td>
              <td className="py-2 px-3 hidden md:table-cell text-tertiary">{track.album}</td>
              <td className="py-2 px-3 text-right text-tertiary text-sm">{formatDate(track.addedAt)}</td>
              <td className="py-2 px-3 text-right text-tertiary font-mono">{Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}</td>
              <td className="py-2 px-3 text-right">
                <Button variant="ghost" size="sm" aria-label="Quitar de favoritos">
                  <Heart size={16} className="text-error" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AlbumsTab() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {MOCK_FAVORITES.albums.map(album => (
        <Link key={album.id} to={`/albums/${album.id}`} className="media-card group relative">
          <img src={album.artwork} alt="" className="media-card-image" loading="lazy" />
          <div className="absolute top-2 right-2">
            <Button variant="ghost" size="sm" aria-label="Quitar de favoritos">
              <Heart size={16} className="text-error" />
            </Button>
          </div>
          <div className="media-card-content">
            <h3 className="media-card-title">{album.title}</h3>
            <p className="media-card-subtitle">{album.artist} · {album.year} · {album.trackCount} canciones</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function ArtistsTab() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {MOCK_FAVORITES.artists.map(artist => (
        <Link key={artist.id} to={`/artists/${artist.id}`} className="media-card group text-center relative">
          <div className="relative aspect-square overflow-hidden rounded-full mx-auto mb-3" style={{ width: '140px', height: '140px' }}>
            <img src={artist.artwork} alt="" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute top-2 right-2">
              <Button variant="ghost" size="sm" aria-label="Quitar de favoritos">
                <Heart size={16} className="text-error" />
              </Button>
            </div>
          </div>
          <div className="media-card-content text-center">
            <h3 className="media-card-title">{artist.name}</h3>
            <p className="media-card-subtitle">{artist.genre} · {artist.followers} oyentes</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function PlaylistsTab() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {MOCK_FAVORITES.playlists.map(playlist => (
        <Link key={playlist.id} to={`/playlists/${playlist.id}`} className="media-card group relative">
          <div className="relative">
            <img src={playlist.artwork} alt="" className="media-card-image" loading="lazy" />
            <div className="absolute top-2 right-2">
              <Button variant="ghost" size="sm" aria-label="Quitar de favoritos">
                <Heart size={16} className="text-error" />
              </Button>
            </div>
            <div className="absolute top-2 left-2">
              <span className="badge badge-primary badge-sm">{playlist.trackCount} canciones</span>
            </div>
          </div>
          <div className="media-card-content">
            <h3 className="media-card-title">{playlist.name}</h3>
            <p className="media-card-subtitle">{playlist.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function EmptyFavorites() {
  return (
    <div className="empty-state">
      <Heart className="empty-state-icon" size={64} />
      <h3 className="empty-state-title">No tienes favoritos aún</h3>
      <p className="empty-state-message">
        Marca canciones, álbumes, artistas y listas de reproducción como favoritos
        para acceder rápidamente a ellos desde aquí.
      </p>
      <Button variant="primary" leftIcon={<Music size={18} />} asChild>
        <Link to="/explore">Explorar música</Link>
      </Button>
    </div>
  );
}

export function FavoritesPage() {
  const [activeTab, setActiveTab] = useState('tracks');

  const tabs: TabItem[] = TABS.map(tab => ({
    id: tab.id,
    label: tab.label,
    content: React.createElement(
      tab.id === 'tracks' ? TracksTab :
      tab.id === 'albums' ? AlbumsTab :
      tab.id === 'artists' ? ArtistsTab :
      PlaylistsTab
    )
  }));

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Favoritos</h1>
        <p className="page-subtitle">Tu música favorita en un solo lugar</p>
      </header>

      {Object.values(MOCK_FAVORITES).every(arr => arr.length === 0) ? (
        <EmptyFavorites />
      ) : (
        <Tabs items={tabs} defaultActive={activeTab} onChange={setActiveTab} variant="line" />
      )}
    </div>
  );
}