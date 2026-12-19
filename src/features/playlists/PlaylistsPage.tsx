/**
 * Playlists Page
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ListMusic, Heart, MoreVertical, Grid, List, Filter, Search, Edit, Trash2, Play, Share2 } from 'lucide-react';
import { Button, Input, Modal, Dropdown } from '@sonora/ui';

const MOCK_PLAYLISTS = Array.from({ length: 8 }, (_, i) => ({
  id: String(i + 1),
  name: `Mi Playlist ${i + 1}`,
  description: i % 2 === 0 ? 'Descripción de la playlist' : '',
  trackCount: 15 + i * 5,
  totalDuration: 3600 + i * 600,
  artwork: '/placeholder-playlist.svg',
  isOwner: true,
  createdAt: Date.now() - i * 86400000,
  updatedAt: Date.now() - i * 86400000
}));

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}

function PlaylistCard({ playlist }: { playlist: any }) {
  const dropdownItems = [
    { id: 'play', label: 'Reproducir', icon: <Play size={14} />, onClick: () => {} },
    { id: 'edit', label: 'Editar', icon: <Edit size={14} />, onClick: () => {} },
    { id: 'share', label: 'Compartir', icon: <Share2 size={14} />, onClick: () => {} },
    { id: 'favorite', label: 'Añadir a favoritos', icon: <Heart size={14} />, onClick: () => {} },
    { id: 'delete', label: 'Eliminar', icon: <Trash2 size={14} />, onClick: () => {}, danger: true }
  ];

  return (
    <Link to={`/playlists/${playlist.id}`} className="media-card group relative">
      <div className="relative">
        <img src={playlist.artwork} alt="" className="media-card-image" loading="lazy" />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button variant="primary" size="lg" aria-label={`Reproducir ${playlist.name}`}>
            <Play size={24} />
          </Button>
        </div>
        <div className="absolute top-2 left-2">
          <span className="badge badge-primary badge-sm">{playlist.trackCount} canciones</span>
        </div>
        <div className="absolute top-2 right-2">
          <Dropdown
            trigger={<Button variant="ghost" size="sm" className="bg-neutral-900/50" aria-label="Más opciones"><MoreVertical size={16} /></Button>}
            items={dropdownItems}
            align="right"
          />
        </div>
      </div>
      <div className="media-card-content">
        <h3 className="media-card-title">{playlist.name}</h3>
        <p className="media-card-subtitle">
          {playlist.description || `${playlist.trackCount} canciones · ${formatDuration(playlist.totalDuration)}`}
        </p>
      </div>
    </Link>
  );
}

function CreatePlaylistModal({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: (name: string, description: string) => void }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onCreate(name.trim(), description.trim());
      setName('');
      setDescription('');
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Crear nueva lista de reproducción" size="sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="playlist-name" className="form-label">Nombre *</label>
          <Input
            id="playlist-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre de la playlist"
            required
            autoFocus
          />
        </div>
        <div>
          <label htmlFor="playlist-description" className="form-label">Descripción (opcional)</label>
          <Input
            id="playlist-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe tu playlist"
            as="textarea"
            rows={3}
          />
        </div>
        <div className="modal-footer">
          <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="primary" disabled={!name.trim()}>Crear</Button>
        </div>
      </form>
    </Modal>
  );
}

export function PlaylistsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const handleCreate = (name: string, description: string) => {
    console.log('Create playlist:', name, description);
  };

  return (
    <div className="page">
      <header className="page-header flex flex-col gap-4">
        <div>
          <h1 className="page-title">Listas de reproducción</h1>
          <p className="page-subtitle">Tus playlists y colaborativas</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative max-sm:hidden">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={20} />
            <Input
              placeholder="Buscar playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              leftIcon={<Search size={20} />}
            />
          </div>
          <div className="flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded">
            <button type="button" onClick={() => setViewMode('grid')} className={`px-3 py-1.5 rounded-l ${viewMode === 'grid' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`} aria-label="Cuadrícula"><Grid size={16} /></button>
            <button type="button" onClick={() => setViewMode('list')} className={`px-3 py-1.5 rounded-r ${viewMode === 'list' ? 'bg-primary-400 text-primary-950' : 'text-tertiary hover:text-primary'}`} aria-label="Lista"><List size={16} /></button>
          </div>
          <Button variant="ghost" aria-label="Filtros"><Filter size={20} /></Button>
          <Button variant="primary" leftIcon={<Plus size={18} />} onClick={() => setCreateModalOpen(true)}>Crear playlist</Button>
        </div>
      </header>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {MOCK_PLAYLISTS.map(playlist => <PlaylistCard key={playlist.id} playlist={playlist} />)}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full" role="table">
            <thead>
              <tr className="border-b border-neutral-300 dark:border-neutral-700">
                <th className="text-left py-3 px-4 font-semibold text-secondary">LISTA</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden md:table-cell">CANCIONES</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden lg:table-cell">DURACIÓN</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden xl:table-cell">CREADA</th>
                <th className="text-left py-3 px-4 font-semibold text-secondary hidden xl:table-cell">ACTUALIZADA</th>
                <th className="text-right py-3 px-4 font-semibold text-secondary">ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_PLAYLISTS.map(playlist => (
                <tr key={playlist.id} className="border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900">
                  <td className="py-3 px-4">
                    <Link to={`/playlists/${playlist.id}`} className="flex items-center gap-3">
                      <img src={playlist.artwork} alt="" className="w-10 h-10 rounded object-cover" />
                      <div>
                        <p className="font-medium text-primary truncate max-w-xs">{playlist.name}</p>
                        {playlist.description && <p className="text-sm text-tertiary truncate max-w-xs">{playlist.description}</p>}
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell text-tertiary">{playlist.trackCount}</td>
                  <td className="py-3 px-4 hidden lg:table-cell text-tertiary font-mono">{formatDuration(playlist.totalDuration)}</td>
                  <td className="py-3 px-4 hidden xl:table-cell text-tertiary text-sm">{formatDate(playlist.createdAt)}</td>
                  <td className="py-3 px-4 hidden xl:table-cell text-tertiary text-sm">{formatDate(playlist.updatedAt)}</td>
                  <td className="py-3 px-4 text-right">
                    <Dropdown
                      trigger={<Button variant="ghost" size="sm" aria-label="Más opciones"><MoreVertical size={16} /></Button>}
                      items={[
                        { id: 'play', label: 'Reproducir', icon: <Play size={14} />, onClick: () => {} },
                        { id: 'edit', label: 'Editar', icon: <Edit size={14} />, onClick: () => {} },
                        { id: 'share', label: 'Compartir', icon: <Share2 size={14} />, onClick: () => {} },
                        { id: 'favorite', label: 'Favorito', icon: <Heart size={14} />, onClick: () => {} },
                        { id: 'delete', label: 'Eliminar', icon: <Trash2 size={14} />, onClick: () => {}, danger: true }
                      ]}
                      align="right"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CreatePlaylistModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  );
}