/**
 * Audio File Scanner - Extract metadata from audio files
 * Web version using browser APIs
 */
import { generateId, now, getFileExtension, isAudioFile, createObjectURL } from '@sonora/shared';
/** Supported audio MIME types */
const AUDIO_MIME_TYPES = {
    'audio/mpeg': 'mp3',
    'audio/mp3': 'mp3',
    'audio/flac': 'flac',
    'audio/ogg': 'ogg',
    'audio/wav': 'wav',
    'audio/wave': 'wav',
    'audio/x-wav': 'wav',
    'audio/mp4': 'm4a',
    'audio/m4a': 'm4a',
    'audio/aac': 'aac',
    'audio/opus': 'opus',
    'audio/webm': 'opus'
};
/** Supported image MIME types */
const IMAGE_MIME_TYPES = {
    'image/jpeg': 'jpeg',
    'image/jpg': 'jpeg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/avif': 'avif'
};
/** ID3v2 tag parser (simplified) */
class ID3Parser {
    static parse(arrayBuffer) {
        const view = new DataView(arrayBuffer);
        const result = {};
        // Check for ID3v2 header
        if (view.getUint8(0) !== 0x49 || view.getUint8(1) !== 0x44 || view.getUint8(2) !== 0x33) {
            return result;
        }
        const version = view.getUint8(3);
        const flags = view.getUint8(5);
        const size = this.readSyncSafeInt(view, 6);
        let offset = 10;
        // Check for extended header
        if (flags & 0x40) {
            const extSize = this.readSyncSafeInt(view, offset);
            offset += extSize + 4;
        }
        // Parse frames
        while (offset < 10 + size && offset + 10 < arrayBuffer.byteLength) {
            const frameId = String.fromCharCode(view.getUint8(offset), view.getUint8(offset + 1), view.getUint8(offset + 2), view.getUint8(offset + 3));
            if (frameId === '')
                break;
            const frameSize = view.getUint32(offset + 4, false);
            const frameFlags = view.getUint16(offset + 8, false);
            offset += 10;
            if (frameSize === 0)
                continue;
            const frameData = new DataView(arrayBuffer, offset, frameSize);
            const text = this.decodeTextFrame(frameData);
            switch (frameId) {
                case 'TIT2':
                    result.title = text;
                    break;
                case 'TPE1':
                    result.artist = text;
                    break;
                case 'TALB':
                    result.album = text;
                    break;
                case 'TRCK':
                    result.trackNumber = parseInt(text.split('/')[0], 10) || undefined;
                    break;
                case 'TPOS':
                    result.discNumber = parseInt(text.split('/')[0], 10) || undefined;
                    break;
                case 'TCON':
                    result.genre = text;
                    break;
                case 'TDRC':
                case 'TYER':
                    result.year = parseInt(text.slice(0, 4), 10) || undefined;
                    break;
                case 'APIC': {
                    // Attached picture
                    const mimeType = this.extractMimeFromAPIC(frameData);
                    if (mimeType && IMAGE_MIME_TYPES[mimeType]) {
                        const imageData = new Uint8Array(arrayBuffer, offset + this.findImageDataOffset(frameData), frameSize - this.findImageDataOffset(frameData));
                        result.artwork = {
                            data: imageData.buffer.slice(imageData.byteOffset, imageData.byteOffset + imageData.byteLength),
                            format: IMAGE_MIME_TYPES[mimeType]
                        };
                    }
                    break;
                }
            }
            offset += frameSize;
        }
        return result;
    }
    static readSyncSafeInt(view, offset) {
        return ((view.getUint8(offset) << 21) |
            (view.getUint8(offset + 1) << 14) |
            (view.getUint8(offset + 2) << 7) |
            view.getUint8(offset + 3));
    }
    static decodeTextFrame(view) {
        if (view.byteLength < 1)
            return '';
        const encoding = view.getUint8(0);
        const data = new Uint8Array(view.buffer, view.byteOffset + 1, view.byteLength - 1);
        switch (encoding) {
            case 0: // ISO-8859-1
                return new TextDecoder('latin1').decode(data);
            case 1: // UTF-16 with BOM
                return new TextDecoder('utf-16').decode(data);
            case 2: // UTF-16BE
                return new TextDecoder('utf-16be').decode(data);
            case 3: // UTF-8
                return new TextDecoder('utf-8').decode(data);
            default:
                return new TextDecoder('utf-8', { fatal: false }).decode(data);
        }
    }
    static extractMimeFromAPIC(view) {
        if (view.byteLength < 1)
            return null;
        const encoding = view.getUint8(0);
        let offset = 1;
        // Read mime type (null-terminated)
        let mimeEnd = offset;
        while (mimeEnd < view.byteLength && view.getUint8(mimeEnd) !== 0)
            mimeEnd++;
        if (mimeEnd >= view.byteLength)
            return null;
        const mimeType = new TextDecoder('ascii').decode(new Uint8Array(view.buffer, view.byteOffset + offset, mimeEnd - offset));
        offset = mimeEnd + 1;
        // Skip picture type (1 byte)
        offset++;
        // Skip description (null-terminated)
        while (offset < view.byteLength && view.getUint8(offset) !== 0)
            offset++;
        offset++;
        return mimeType;
    }
    static findImageDataOffset(view) {
        if (view.byteLength < 1)
            return 0;
        const encoding = view.getUint8(0);
        let offset = 1;
        // Skip mime type
        while (offset < view.byteLength && view.getUint8(offset) !== 0)
            offset++;
        offset++;
        // Skip picture type
        offset++;
        // Skip description
        while (offset < view.byteLength && view.getUint8(offset) !== 0)
            offset++;
        offset++;
        return offset;
    }
}
/** MP4/M4A metadata parser (simplified) */
class MP4Parser {
    static parse(arrayBuffer) {
        const view = new DataView(arrayBuffer);
        const result = {};
        // Find 'moov' atom
        const moovOffset = this.findAtom(view, 'moov');
        if (moovOffset === -1)
            return result;
        // Find 'udta' -> 'meta' -> 'ilst'
        const udtaOffset = this.findAtomAt(view, moovOffset, 'udta');
        if (udtaOffset === -1)
            return result;
        const metaOffset = this.findAtomAt(view, udtaOffset, 'meta');
        if (metaOffset === -1)
            return result;
        const ilstOffset = this.findAtomAt(view, metaOffset, 'ilst');
        if (ilstOffset === -1)
            return result;
        // Parse ilst children
        this.parseIlst(view, ilstOffset, result);
        return result;
    }
    static findAtom(view, atom) {
        let offset = 0;
        const atomBytes = new TextEncoder().encode(atom);
        while (offset + 8 <= view.byteLength) {
            const size = view.getUint32(offset, false);
            const type = new TextDecoder('ascii').decode(new Uint8Array(view.buffer, view.byteOffset + offset + 4, 4));
            if (type === atom)
                return offset;
            if (size < 8)
                break;
            offset += size;
        }
        return -1;
    }
    static findAtomAt(view, startOffset, atom) {
        const size = view.getUint32(startOffset, false);
        let offset = startOffset + 8;
        const end = startOffset + size;
        const atomBytes = new TextEncoder().encode(atom);
        while (offset + 8 <= end && offset < view.byteLength) {
            const atomSize = view.getUint32(offset, false);
            const type = new TextDecoder('ascii').decode(new Uint8Array(view.buffer, view.byteOffset + offset + 4, 4));
            if (type === atom)
                return offset;
            if (atomSize < 8)
                break;
            offset += atomSize;
        }
        return -1;
    }
    static parseIlst(view, offset, result) {
        const size = view.getUint32(offset, false);
        let current = offset + 8;
        const end = offset + size;
        const tagMap = {
            '\u00a9nam': 'title',
            '\u00a9ART': 'artist',
            '\u00a9alb': 'album',
            '\u00a9gen': 'genre',
            '\u00a9day': 'year',
            'trkn': 'trackNumber',
            'disk': 'discNumber',
            'covr': 'artwork'
        };
        while (current + 8 <= end && current < view.byteLength) {
            const atomSize = view.getUint32(current, false);
            const atomType = new TextDecoder('ascii').decode(new Uint8Array(view.buffer, view.byteOffset + current + 4, 4));
            if (tagMap[atomType]) {
                const dataOffset = current + 8;
                const dataView = new DataView(view.buffer, view.byteOffset + dataOffset, atomSize - 8);
                // Find 'data' atom
                const dataAtomOffset = this.findAtomAt(view, dataOffset, 'data');
                if (dataAtomOffset !== -1) {
                    const dataSize = view.getUint32(dataAtomOffset, false);
                    const dataDataView = new DataView(view.buffer, view.byteOffset + dataAtomOffset + 16, dataSize - 16); // Skip header + flags + locale
                    const key = tagMap[atomType];
                    if (key === 'year') {
                        const text = new TextDecoder('utf-8').decode(new Uint8Array(dataDataView.buffer, dataDataView.byteOffset, dataDataView.byteLength));
                        result.year = parseInt(text.slice(0, 4), 10) || undefined;
                    }
                    else if (key === 'trackNumber' || key === 'discNumber') {
                        // trkn/disk are binary: 2x uint16 (current, total)
                        if (dataDataView.byteLength >= 4) {
                            result[key] = dataDataView.getUint16(0, false);
                        }
                    }
                    else if (key === 'artwork') {
                        // Cover art - first bytes indicate format
                        const bytes = new Uint8Array(dataDataView.buffer, dataDataView.byteOffset, Math.min(8, dataDataView.byteLength));
                        let format = 'jpeg';
                        if (bytes[0] === 0x89 && bytes[1] === 0x50)
                            format = 'png';
                        else if (bytes[0] === 0x52 && bytes[1] === 0x49)
                            format = 'webp'; // RIFF
                        else if (bytes[0] === 0xFF && bytes[1] === 0xD8)
                            format = 'jpeg';
                        result.artwork = {
                            data: dataDataView.buffer.slice(dataDataView.byteOffset, dataDataView.byteOffset + dataDataView.byteLength),
                            format
                        };
                    }
                    else {
                        const text = new TextDecoder('utf-8').decode(new Uint8Array(dataDataView.buffer, dataDataView.byteOffset, dataDataView.byteLength));
                        result[key] = text;
                    }
                }
            }
            if (atomSize < 8)
                break;
            current += atomSize;
        }
    }
}
/** Generic metadata extractor using HTMLAudioElement duration */
async function getDurationFromAudio(file) {
    return new Promise((resolve) => {
        const url = URL.createObjectURL(file);
        const audio = new Audio();
        audio.preload = 'metadata';
        audio.src = url;
        const cleanup = () => {
            audio.removeEventListener('loadedmetadata', onLoad);
            audio.removeEventListener('error', onError);
            URL.revokeObjectURL(url);
        };
        const onLoad = () => {
            cleanup();
            resolve(audio.duration);
        };
        const onError = () => {
            cleanup();
            resolve(0);
        };
        audio.addEventListener('loadedmetadata', onLoad);
        audio.addEventListener('error', onError);
    });
}
/** Extract metadata from a single file */
export async function extractMetadata(file) {
    const format = (AUDIO_MIME_TYPES[file.type] || getFileExtension(file.name).toLowerCase());
    const arrayBuffer = await file.arrayBuffer();
    let metadata = { format };
    try {
        // Try ID3v2 (MP3)
        if (format === 'mp3') {
            metadata = { ...metadata, ...ID3Parser.parse(arrayBuffer) };
        }
        // Try MP4 (M4A, MP4)
        else if (format === 'm4a' || format === 'mp4') {
            metadata = { ...metadata, ...MP4Parser.parse(arrayBuffer) };
        }
        // Try Vorbis comments (OGG, FLAC, Opus) - simplified
        else if (format === 'ogg' || format === 'flac' || format === 'opus') {
            // Vorbis comments are complex, skip for now
            // Could use a library like 'music-metadata' in the future
        }
    }
    catch (error) {
        console.warn('Metadata extraction failed:', error);
    }
    // Fallback: get duration from audio element
    if (!metadata.duration) {
        metadata.duration = await getDurationFromAudio(file);
    }
    // Fallback: use filename for title
    if (!metadata.title) {
        metadata.title = file.name.replace(/\.[^.]+$/, '');
    }
    return metadata;
}
/** Create library track from file */
export async function createTrackFromFile(file, metadata) {
    const id = generateId();
    const timestamp = now();
    const objectUrl = createObjectURL(file);
    // Create artwork URL if available
    let artworkUrl;
    if (metadata.artwork) {
        const blob = new Blob([metadata.artwork.data], { type: `image/${metadata.artwork.format}` });
        artworkUrl = URL.createObjectURL(blob);
    }
    return {
        id,
        title: metadata.title || file.name.replace(/\.[^.]+$/, ''),
        artist: metadata.artist || 'Artista desconocido',
        artistId: generateId(), // Will be resolved later
        album: metadata.album,
        albumId: metadata.album ? generateId() : undefined,
        trackNumber: metadata.trackNumber,
        discNumber: metadata.discNumber,
        duration: metadata.duration || 0,
        genre: metadata.genre,
        year: metadata.year,
        artworkUrl,
        audioUrl: objectUrl,
        format: metadata.format,
        fileSize: file.size,
        dateAdded: timestamp,
        dateModified: timestamp,
        file,
        objectUrl,
        playCount: 0,
        favorite: false,
        source: 'local'
    };
}
/** Scan multiple files */
export async function scanFiles(files) {
    const tracks = [];
    const albumMap = new Map();
    const artistMap = new Map();
    const errors = [];
    for (const file of files) {
        if (!isAudioFile(file.name)) {
            errors.push({ file, error: 'Formato de audio no soportado' });
            continue;
        }
        try {
            const metadata = await extractMetadata(file);
            const track = await createTrackFromFile(file, metadata);
            tracks.push(track);
            // Build album
            if (track.album) {
                const albumKey = `${track.artist}|${track.album}`;
                if (!albumMap.has(albumKey)) {
                    albumMap.set(albumKey, {
                        id: track.albumId,
                        title: track.album,
                        artist: track.artist,
                        artistId: track.artistId,
                        year: track.year,
                        genre: track.genre,
                        artworkUrl: track.artworkUrl,
                        trackCount: 0,
                        totalDuration: 0,
                        dateAdded: track.dateAdded,
                        dateModified: track.dateAdded,
                        source: 'local'
                    });
                }
                const album = albumMap.get(albumKey);
                album.trackCount++;
                album.totalDuration = (album.totalDuration + track.duration);
            }
            // Build artist
            const artistKey = track.artist;
            if (!artistMap.has(artistKey)) {
                artistMap.set(artistKey, {
                    id: track.artistId,
                    name: track.artist,
                    artworkUrl: track.artworkUrl,
                    albumCount: 0,
                    trackCount: 0,
                    totalDuration: 0,
                    dateAdded: track.dateAdded,
                    dateModified: track.dateAdded,
                    source: 'local'
                });
            }
            const artist = artistMap.get(artistKey);
            artist.trackCount++;
            artist.totalDuration = (artist.totalDuration + track.duration);
        }
        catch (error) {
            errors.push({ file, error: error instanceof Error ? error.message : 'Error desconocido' });
        }
    }
    // Update album counts for artists
    for (const album of albumMap.values()) {
        const artist = artistMap.get(album.artist);
        if (artist) {
            artist.albumCount++;
        }
    }
    return {
        tracks,
        albums: Array.from(albumMap.values()),
        artists: Array.from(artistMap.values()),
        errors
    };
}
/** Revoke object URLs for tracks */
export function revokeTrackUrls(tracks) {
    for (const track of tracks) {
        if (track.objectUrl)
            URL.revokeObjectURL(track.objectUrl);
        if (track.artworkUrl)
            URL.revokeObjectURL(track.artworkUrl);
    }
}
/** Create artwork URL from metadata */
export function createArtworkUrl(artwork) {
    if (!artwork)
        return undefined;
    const blob = new Blob([artwork.data], { type: `image/${artwork.format}` });
    return URL.createObjectURL(blob);
}
/** Format duration for display */
export function formatDuration(seconds) {
    const total = Math.floor(seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}
//# sourceMappingURL=scanner.js.map