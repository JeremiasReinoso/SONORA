/**
 * IndexedDB Storage Adapter for Web
 * Uses idb library for type-safe IndexedDB access
 */
import { openDB } from 'idb';
import { createId, now } from '@sonora/shared';
/** Database name and version */
const DB_NAME = 'sonora-library';
const DB_VERSION = 1;
/** Storage adapter implementation */
export class IndexedDBAdapter {
    db = null;
    initialized = false;
    async initialize() {
        if (this.initialized)
            return;
        this.db = await openDB(DB_NAME, DB_VERSION, {
            upgrade(db) {
                // Tracks store
                const trackStore = db.createObjectStore('tracks', { keyPath: 'id' });
                trackStore.createIndex('by-artist', 'artistId');
                trackStore.createIndex('by-album', 'albumId');
                trackStore.createIndex('by-date-added', 'dateAdded');
                trackStore.createIndex('by-favorite', 'favorite');
                trackStore.createIndex('by-source', 'source');
                // Albums store
                const albumStore = db.createObjectStore('albums', { keyPath: 'id' });
                albumStore.createIndex('by-artist', 'artistId');
                albumStore.createIndex('by-date-added', 'dateAdded');
                albumStore.createIndex('by-source', 'source');
                // Artists store
                const artistStore = db.createObjectStore('artists', { keyPath: 'id' });
                artistStore.createIndex('by-date-added', 'dateAdded');
                artistStore.createIndex('by-source', 'source');
                // Playlists store
                const playlistStore = db.createObjectStore('playlists', { keyPath: 'id' });
                playlistStore.createIndex('by-date-modified', 'dateModified');
                // Import jobs store
                const jobStore = db.createObjectStore('importJobs', { keyPath: 'id' });
                jobStore.createIndex('by-status', 'status');
                jobStore.createIndex('by-started-at', 'startedAt');
                // Favorites store
                const favStore = db.createObjectStore('favorites', { keyPath: 'id' });
                favStore.createIndex('by-track', 'trackId');
                favStore.createIndex('by-added-at', 'addedAt');
                // Metadata store
                db.createObjectStore('metadata', { keyPath: 'key' });
            }
        });
        this.initialized = true;
    }
    async close() {
        if (this.db) {
            this.db.close();
            this.db = null;
            this.initialized = false;
        }
    }
    assertDb() {
        if (!this.db)
            throw new Error('Database not initialized');
        return this.db;
    }
    // ========================================================================
    // Tracks
    // ========================================================================
    async getTrack(id) {
        const result = await this.assertDb().get('tracks', id);
        return result ?? null;
    }
    async getTracks(ids) {
        const db = this.assertDb();
        const results = await Promise.all(ids.map((id) => db.get('tracks', id)));
        return results.filter((t) => t !== undefined);
    }
    async getAllTracks(filters, pagination, sort) {
        const db = this.assertDb();
        const tx = db.transaction('tracks', 'readonly');
        const store = tx.objectStore('tracks');
        let cursor;
        // @ts-expect-error - idb index types are complex
        let index = store;
        // Apply filters
        if (filters?.artistIds?.length) {
            // @ts-expect-error - idb index types are complex
            index = store.index('by-artist');
            // @ts-expect-error - idb index/cursor types are complex
            cursor = await index.openCursor(IDBKeyRange.only(filters.artistIds[0]));
        }
        else if (filters?.albumIds?.length) {
            // @ts-expect-error - idb index types are complex
            index = store.index('by-album');
            // @ts-expect-error - idb index/cursor types are complex
            cursor = await index.openCursor(IDBKeyRange.only(filters.albumIds[0]));
        }
        else if (filters?.favorite !== undefined) {
            // @ts-expect-error - idb index types are complex
            index = store.index('by-favorite');
            // @ts-expect-error - idb index/cursor types are complex
            cursor = await index.openCursor(IDBKeyRange.only(filters.favorite));
        }
        else if (filters?.source) {
            // @ts-expect-error - idb index types are complex
            index = store.index('by-source');
            // @ts-expect-error - idb index/cursor types are complex
            cursor = await index.openCursor(IDBKeyRange.only(filters.source));
        }
        else {
            // @ts-expect-error - idb cursor types are complex
            cursor = await store.openCursor();
        }
        const results = [];
        let skipped = 0;
        const offset = pagination ? (pagination.page - 1) * pagination.limit : 0;
        const limit = pagination?.limit || 100;
        while (cursor && results.length < limit) {
            const track = cursor.value;
            if (this.matchesFilters(track, filters)) {
                if (skipped >= offset) {
                    results.push(track);
                }
                skipped++;
            }
            // @ts-expect-error - idb cursor types are complex
            cursor = await cursor.continue();
        }
        await tx.done;
        // Apply sorting
        if (sort) {
            results.sort((a, b) => this.compareTracks(a, b, sort.field, sort.direction));
        }
        else {
            // Default sort by date added descending
            results.sort((a, b) => b.dateAdded - a.dateAdded);
        }
        // Get total count (simplified - in production use count index)
        const total = await db.count('tracks');
        return {
            items: results,
            total,
            page: pagination?.page || 1,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNext: offset + results.length < total,
            hasPrev: offset > 0
        };
    }
    async saveTrack(track) {
        await this.assertDb().put('tracks', track);
    }
    async saveTracks(tracks) {
        const db = this.assertDb();
        const tx = db.transaction('tracks', 'readwrite');
        await Promise.all(tracks.map((track) => tx.store.put(track)));
        await tx.done;
    }
    async deleteTrack(id) {
        await this.assertDb().delete('tracks', id);
    }
    async deleteTracks(ids) {
        const db = this.assertDb();
        const tx = db.transaction('tracks', 'readwrite');
        await Promise.all(ids.map((id) => tx.store.delete(id)));
        await tx.done;
    }
    async searchTracks(query, limit = 50) {
        const db = this.assertDb();
        const lowerQuery = query.toLowerCase();
        const allTracks = await db.getAll('tracks');
        return allTracks
            .filter((track) => track.title.toLowerCase().includes(lowerQuery) ||
            track.artist.toLowerCase().includes(lowerQuery) ||
            track.album?.toLowerCase().includes(lowerQuery))
            .slice(0, limit);
    }
    // ========================================================================
    // Albums
    // ========================================================================
    async getAlbum(id) {
        const result = await this.assertDb().get('albums', id);
        return result ?? null;
    }
    async getAlbums(ids) {
        const db = this.assertDb();
        const results = await Promise.all(ids.map((id) => db.get('albums', id)));
        return results.filter((a) => a !== undefined);
    }
    async getAllAlbums(filters, pagination, sort) {
        const db = this.assertDb();
        const tx = db.transaction('albums', 'readonly');
        const store = tx.objectStore('albums');
        let cursor;
        if (filters?.artistIds?.length) {
            const index = store.index('by-artist');
            // @ts-expect-error - idb index/cursor types are complex
            cursor = await index.openCursor(IDBKeyRange.only(filters.artistIds[0]));
        }
        else if (filters?.source) {
            const index = store.index('by-source');
            // @ts-expect-error - idb index/cursor types are complex
            cursor = await index.openCursor(IDBKeyRange.only(filters.source));
        }
        else {
            // @ts-expect-error - idb cursor types are complex
            cursor = await store.openCursor();
        }
        const results = [];
        let skipped = 0;
        const offset = pagination ? (pagination.page - 1) * pagination.limit : 0;
        const limit = pagination?.limit || 50;
        while (cursor && results.length < limit) {
            const album = cursor.value;
            if (this.matchesAlbumFilters(album, filters)) {
                if (skipped >= offset) {
                    results.push(album);
                }
                skipped++;
            }
            // @ts-expect-error - idb cursor types are complex
            cursor = await cursor.continue();
        }
        await tx.done;
        if (sort) {
            results.sort((a, b) => this.compareAlbums(a, b, sort.field, sort.direction));
        }
        else {
            results.sort((a, b) => b.dateAdded - a.dateAdded);
        }
        const total = await db.count('albums');
        return {
            items: results,
            total,
            page: pagination?.page || 1,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNext: offset + results.length < total,
            hasPrev: offset > 0
        };
    }
    async saveAlbum(album) {
        await this.assertDb().put('albums', album);
    }
    async saveAlbums(albums) {
        const db = this.assertDb();
        const tx = db.transaction('albums', 'readwrite');
        await Promise.all(albums.map((album) => tx.store.put(album)));
        await tx.done;
    }
    async deleteAlbum(id) {
        await this.assertDb().delete('albums', id);
    }
    async getAlbumTracks(albumId) {
        const db = this.assertDb();
        const index = db.transaction('tracks', 'readonly').store.index('by-album');
        return index.getAll(IDBKeyRange.only(albumId));
    }
    // ========================================================================
    // Artists
    // ========================================================================
    async getArtist(id) {
        const result = await this.assertDb().get('artists', id);
        return result ?? null;
    }
    async getArtists(ids) {
        const db = this.assertDb();
        const results = await Promise.all(ids.map((id) => db.get('artists', id)));
        return results.filter((a) => a !== undefined);
    }
    async getAllArtists(filters, pagination, sort) {
        const db = this.assertDb();
        const tx = db.transaction('artists', 'readonly');
        const store = tx.objectStore('artists');
        let cursor;
        if (filters?.source) {
            const index = store.index('by-source');
            // @ts-expect-error - idb index/cursor types are complex
            cursor = await index.openCursor(IDBKeyRange.only(filters.source));
        }
        else {
            // @ts-expect-error - idb cursor types are complex
            cursor = await store.openCursor();
        }
        const results = [];
        let skipped = 0;
        const offset = pagination ? (pagination.page - 1) * pagination.limit : 0;
        const limit = pagination?.limit || 50;
        while (cursor && results.length < limit) {
            const artist = cursor.value;
            if (this.matchesArtistFilters(artist, filters)) {
                if (skipped >= offset) {
                    results.push(artist);
                }
                skipped++;
            }
            // @ts-expect-error - idb cursor types are complex
            cursor = await cursor.continue();
        }
        await tx.done;
        if (sort) {
            results.sort((a, b) => this.compareArtists(a, b, sort.field, sort.direction));
        }
        else {
            results.sort((a, b) => b.dateAdded - a.dateAdded);
        }
        const total = await db.count('artists');
        return {
            items: results,
            total,
            page: pagination?.page || 1,
            limit,
            totalPages: Math.ceil(total / limit),
            hasNext: offset + results.length < total,
            hasPrev: offset > 0
        };
    }
    async saveArtist(artist) {
        await this.assertDb().put('artists', artist);
    }
    async saveArtists(artists) {
        const db = this.assertDb();
        const tx = db.transaction('artists', 'readwrite');
        await Promise.all(artists.map((artist) => tx.store.put(artist)));
        await tx.done;
    }
    async deleteArtist(id) {
        await this.assertDb().delete('artists', id);
    }
    async getArtistAlbums(artistId) {
        const db = this.assertDb();
        const index = db.transaction('albums', 'readonly').store.index('by-artist');
        return index.getAll(IDBKeyRange.only(artistId));
    }
    async getArtistTracks(artistId) {
        const db = this.assertDb();
        const index = db.transaction('tracks', 'readonly').store.index('by-artist');
        return index.getAll(IDBKeyRange.only(artistId));
    }
    // ========================================================================
    // Playlists
    // ========================================================================
    async getPlaylist(id) {
        const result = await this.assertDb().get('playlists', id);
        return result ?? null;
    }
    async getAllPlaylists(pagination) {
        const db = this.assertDb();
        const index = db.transaction('playlists', 'readonly').store.index('by-date-modified');
        const all = await index.getAll();
        const limit = pagination?.limit || 50;
        const offset = pagination ? (pagination.page - 1) * limit : 0;
        const items = all.slice(offset, offset + limit);
        return {
            items,
            total: all.length,
            page: pagination?.page || 1,
            limit,
            totalPages: Math.ceil(all.length / limit),
            hasNext: offset + items.length < all.length,
            hasPrev: offset > 0
        };
    }
    async savePlaylist(playlist) {
        await this.assertDb().put('playlists', playlist);
    }
    async deletePlaylist(id) {
        await this.assertDb().delete('playlists', id);
    }
    async getPlaylistTracks(playlistId) {
        const playlist = await this.getPlaylist(playlistId);
        if (!playlist)
            return [];
        return this.getTracks(playlist.trackIds);
    }
    // ========================================================================
    // Favorites
    // ========================================================================
    async getFavorites() {
        const db = this.assertDb();
        const favorites = await db.getAllFromIndex('favorites', 'by-added-at');
        return favorites.map((f) => f.trackId);
    }
    async addFavorite(trackId) {
        const db = this.assertDb();
        const existing = await db.getFromIndex('favorites', 'by-track', trackId);
        if (!existing) {
            await db.put('favorites', {
                id: createId(),
                trackId,
                addedAt: now()
            });
        }
    }
    async removeFavorite(trackId) {
        const db = this.assertDb();
        const existing = await db.getFromIndex('favorites', 'by-track', trackId);
        if (existing) {
            await db.delete('favorites', existing.id);
        }
    }
    // ========================================================================
    // Stats
    // ========================================================================
    async getStats() {
        const db = this.assertDb();
        const [tracks, albums, artists, playlists] = await Promise.all([
            db.count('tracks'),
            db.count('albums'),
            db.count('artists'),
            db.count('playlists')
        ]);
        // Get all tracks for detailed stats
        const allTracks = await db.getAll('tracks');
        const totalDuration = allTracks.reduce((sum, t) => sum + t.duration, 0);
        const totalSize = allTracks.reduce((sum, t) => sum + t.fileSize, 0);
        const genres = [...new Set(allTracks.map((t) => t.genre).filter(Boolean))];
        const years = [...new Set(allTracks.map((t) => t.year).filter(Boolean))];
        const sources = {
            local: allTracks.filter((t) => t.source === 'local').length,
            remote: allTracks.filter((t) => t.source === 'remote').length
        };
        return {
            trackCount: tracks,
            albumCount: albums,
            artistCount: artists,
            playlistCount: playlists,
            totalDuration,
            totalSize,
            genres,
            years,
            sources
        };
    }
    // ========================================================================
    // Import Jobs
    // ========================================================================
    async saveImportJob(job) {
        await this.assertDb().put('importJobs', job);
    }
    async getImportJob(id) {
        const result = await this.assertDb().get('importJobs', id);
        return result ?? null;
    }
    async getImportJobs() {
        const db = this.assertDb();
        const index = db.transaction('importJobs', 'readonly').store.index('by-started-at');
        return index.getAll();
    }
    // ========================================================================
    // Helpers
    // ========================================================================
    matchesFilters(track, filters) {
        if (!filters)
            return true;
        if (filters.query) {
            const q = filters.query.toLowerCase();
            if (!track.title.toLowerCase().includes(q) &&
                !track.artist.toLowerCase().includes(q) &&
                !track.album?.toLowerCase().includes(q)) {
                return false;
            }
        }
        if (filters.genre && track.genre !== filters.genre)
            return false;
        if (filters.year && track.year !== filters.year)
            return false;
        if (filters.source && track.source !== filters.source)
            return false;
        if (filters.favorite !== undefined && track.favorite !== filters.favorite)
            return false;
        if (filters.dateAddedRange) {
            if (track.dateAdded < filters.dateAddedRange.start || track.dateAdded > filters.dateAddedRange.end) {
                return false;
            }
        }
        return true;
    }
    matchesAlbumFilters(album, filters) {
        if (!filters)
            return true;
        if (filters.genre && album.genre !== filters.genre)
            return false;
        if (filters.year && album.year !== filters.year)
            return false;
        if (filters.source && album.source !== filters.source)
            return false;
        return true;
    }
    matchesArtistFilters(artist, filters) {
        if (!filters)
            return true;
        if (filters.source && artist.source !== filters.source)
            return false;
        return true;
    }
    compareTracks(a, b, field, direction) {
        let aVal = a[field];
        let bVal = b[field];
        // Handle special fields
        if (field === 'artist') {
            aVal = a.artist;
            bVal = b.artist;
        }
        else if (field === 'album') {
            aVal = a.album || '';
            bVal = b.album || '';
        }
        else if (field === 'playCount') {
            aVal = a.playCount;
            bVal = b.playCount;
        }
        else if (field === 'lastPlayed') {
            aVal = a.lastPlayed || 0;
            bVal = b.lastPlayed || 0;
        }
        else if (field === 'dateAdded') {
            aVal = a.dateAdded;
            bVal = b.dateAdded;
        }
        const multiplier = direction === 'asc' ? 1 : -1;
        if (typeof aVal === 'string' && typeof bVal === 'string') {
            return aVal.localeCompare(bVal) * multiplier;
        }
        if (typeof aVal === 'number' && typeof bVal === 'number') {
            return (aVal - bVal) * multiplier;
        }
        return 0;
    }
    compareAlbums(a, b, field, direction) {
        const multiplier = direction === 'asc' ? 1 : -1;
        if (field === 'title' || field === 'artist') {
            const aVal = field === 'title' ? a.title : a.artist;
            const bVal = field === 'title' ? b.title : b.artist;
            return aVal.localeCompare(bVal) * multiplier;
        }
        if (field === 'dateAdded') {
            return (a.dateAdded - b.dateAdded) * multiplier;
        }
        return 0;
    }
    compareArtists(a, b, field, direction) {
        const multiplier = direction === 'asc' ? 1 : -1;
        if (field === 'title' || field === 'artist') {
            return a.name.localeCompare(b.name) * multiplier;
        }
        if (field === 'dateAdded') {
            return (a.dateAdded - b.dateAdded) * multiplier;
        }
        return 0;
    }
}
/** Create and initialize adapter */
export async function createIndexedDBAdapter() {
    const adapter = new IndexedDBAdapter();
    await adapter.initialize();
    return adapter;
}
//# sourceMappingURL=database.js.map