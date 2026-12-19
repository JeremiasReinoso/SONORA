/**
 * IndexedDB Storage Adapter for Web
 * Uses idb library for type-safe IndexedDB access
 */
import type { ID, LibraryTrack, LibraryAlbum, LibraryArtist, LibraryPlaylist, ImportJob, LibraryFilters, LibrarySortField, PaginationParams, PaginatedResponse, SortConfig, LibraryStats, StorageAdapter } from './types';
/** Storage adapter implementation */
export declare class IndexedDBAdapter implements StorageAdapter {
    private db;
    private initialized;
    initialize(): Promise<void>;
    close(): Promise<void>;
    private assertDb;
    getTrack(id: ID): Promise<LibraryTrack | null>;
    getTracks(ids: ID[]): Promise<LibraryTrack[]>;
    getAllTracks(filters?: LibraryFilters, pagination?: PaginationParams, sort?: SortConfig<LibrarySortField>): Promise<PaginatedResponse<LibraryTrack>>;
    saveTrack(track: LibraryTrack): Promise<void>;
    saveTracks(tracks: LibraryTrack[]): Promise<void>;
    deleteTrack(id: ID): Promise<void>;
    deleteTracks(ids: ID[]): Promise<void>;
    searchTracks(query: string, limit?: number): Promise<LibraryTrack[]>;
    getAlbum(id: ID): Promise<LibraryAlbum | null>;
    getAlbums(ids: ID[]): Promise<LibraryAlbum[]>;
    getAllAlbums(filters?: LibraryFilters, pagination?: PaginationParams, sort?: SortConfig<LibrarySortField>): Promise<PaginatedResponse<LibraryAlbum>>;
    saveAlbum(album: LibraryAlbum): Promise<void>;
    saveAlbums(albums: LibraryAlbum[]): Promise<void>;
    deleteAlbum(id: ID): Promise<void>;
    getAlbumTracks(albumId: ID): Promise<LibraryTrack[]>;
    getArtist(id: ID): Promise<LibraryArtist | null>;
    getArtists(ids: ID[]): Promise<LibraryArtist[]>;
    getAllArtists(filters?: LibraryFilters, pagination?: PaginationParams, sort?: SortConfig<LibrarySortField>): Promise<PaginatedResponse<LibraryArtist>>;
    saveArtist(artist: LibraryArtist): Promise<void>;
    saveArtists(artists: LibraryArtist[]): Promise<void>;
    deleteArtist(id: ID): Promise<void>;
    getArtistAlbums(artistId: ID): Promise<LibraryAlbum[]>;
    getArtistTracks(artistId: ID): Promise<LibraryTrack[]>;
    getPlaylist(id: ID): Promise<LibraryPlaylist | null>;
    getAllPlaylists(pagination?: PaginationParams): Promise<PaginatedResponse<LibraryPlaylist>>;
    savePlaylist(playlist: LibraryPlaylist): Promise<void>;
    deletePlaylist(id: ID): Promise<void>;
    getPlaylistTracks(playlistId: ID): Promise<LibraryTrack[]>;
    getFavorites(): Promise<ID[]>;
    addFavorite(trackId: ID): Promise<void>;
    removeFavorite(trackId: ID): Promise<void>;
    getStats(): Promise<LibraryStats>;
    saveImportJob(job: ImportJob): Promise<void>;
    getImportJob(id: ID): Promise<ImportJob | null>;
    getImportJobs(): Promise<ImportJob[]>;
    private matchesFilters;
    private matchesAlbumFilters;
    private matchesArtistFilters;
    private compareTracks;
    private compareAlbums;
    private compareArtists;
}
/** Create and initialize adapter */
export declare function createIndexedDBAdapter(): Promise<IndexedDBAdapter>;
//# sourceMappingURL=database.d.ts.map