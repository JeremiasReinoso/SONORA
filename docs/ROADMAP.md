# SONORA - Roadmap

## Sprint 01 - Foundation ✅ (Actual)
- [x] Monorepo setup con pnpm workspaces
- [x] TypeScript strict configuration
- [x] ESLint + Prettier + Husky
- [x] Design System Neo-Brutalism (CSS Variables)
- [x] Componentes UI base (Button, Input, Card, Avatar, Badge, Modal, Toast, etc.)
- [x] React Router + Lazy loading
- [x] Sidebar navegación responsive (colapsable, mobile overlay)
- [x] Layout principal con Player Bar persistente
- [x] Audio Engine abstraction (HTMLAudioElement)
- [x] Player Store (Zustand) con queue, shuffle, repeat, volume
- [x] Library types + IndexedDB adapter
- [x] Metadata scanner (ID3, MP4)
- [x] Theme system completo con personalizador visual
- [x] Páginas: Home, Explore, Search, Library, Albums, Artists, Favorites, Playlists, Settings
- [x] Auth screens: Login, Register, Recovery, Verify
- [x] Documentación: ARCHITECTURE.md, PRIVACY.md, ROADMAP.md

## Sprint 02 - Core Functionality
- [ ] Reproducción real de archivos locales
- [ ] Importador de archivos (drag & drop, selector)
- [ ] Escáner de biblioteca con progreso
- [ ] Persistencia de queue y estado de reproducción
- [ ] Media Session API (controles en lock screen/notificación)
- [ ] Keyboard shortcuts (Space, Arrows, M, S, R)
- [ ] Context menus (click derecho en tracks/albums/artists)
- [ ] Arrastrar y soltar para reordenar queue/playlists
- [ ] Búsqueda real en biblioteca local
- [ ] Filtros avanzados en Library/Albums/Artists
- [ ] Vista de álbum individual con tracks
- [ ] Vista de artista individual con albums/top tracks
- [ ] Playlist editor (crear, editar, reordenar, eliminar tracks)

## Sprint 03 - Polish & Features
- [ ] Equalizer (Web Audio API)
- [ ] Visualizador de audio (canvas)
- [ ] Crossfade real entre tracks
- [ ] Gapless playback
- [ ] ReplayGain / Normalización de volumen
- [ ] Letras sincronizadas (LRC support)
- [ ] Scrobbler local (estadísticas propias)
- [ ] Smart playlists (reglas: género, año, rating, play count)
- [ ] Rating system (estrellas/heart)
- [ ] Etiquetas personalizadas
- [ ] Múltiples colas (Queue, Up Next, History)
- [ ] Sleep timer
- [ ] Alarm / Wake up con música

## Sprint 04 - Artist Platform
- [ ] Portal para artistas independientes
- [ ] Subida de tracks (resumible, chunks)
- [ ] Metadatos completos (ISRC, UPC, créditos)
- [ ] Verificación de identidad
- [ ] Analytics básicos (plays, listeners, geography) - solo agregados, anónimos
- [ ] Pagos / Donaciones (Stripe, crypto)
- [ ] Perfil público de artista
- [ ] Seguir artistas (notificaciones de nuevos lanzamientos)

## Sprint 05 - Sync & Multi-device
- [ ] Supabase Auth auto-alojado
- [ ] E2E Encryption para sync
- [ ] Device pairing (QR code)
- [ ] Conflict resolution (last-write-wins + manual)
- [ ] Selective sync (qué playlists sincronizar)
- [ ] Backup automático cifrado
- [ ] Import/Export completo (JSON + archivos)

## Sprint 06 - Tauri 2 Desktop App
- [ ] Configuración Tauri 2
- [ ] SQLite backend para library
- [ ] File system access (watch folders opcional)
- [ ] System tray con controles
- [ ] Global keyboard shortcuts
- [ ] Native menus
- [ ] Auto-updater
- [ ] Code signing (Windows/macOS)
- [ ] Installers (MSI, DMG, AppImage, deb, rpm)
- [ ] MPRIS integration (Linux)
- [ ] Windows Media Session / macOS Now Playing

## Sprint 07 - Advanced Features
- [ ] Plugin system (WASM sandboxed)
- [ ] Last.fm / ListenBrainz scrobbling (opcional)
- [ ] Spotify/Apple Music import (playlists only, via API)
- [ ] Podcasts support (RSS + audio)
- [ ] Radio streams (Icecast/Shoutcast)
- [ ] Collaborative playlists (CRDT)
- [ ] Social features (follow users, shared queues)
- [ ] Listening parties (sync playback)

## Sprint 08 - Platform & Ecosystem
- [ ] Mobile apps (Capacitor / React Native)
- [ ] Web Extension (control from browser)
- [ ] Discord Rich Presence
- [ ] OBS / Streamer integration
- [ ] API pública para terceros
- [ ] Theme marketplace
- [ ] Plugin marketplace

## Technical Debt & Quality
- [ ] Unit tests (Vitest) - Target: 80% coverage
- [ ] E2E tests (Playwright) - Critical paths
- [ ] Visual regression (Chromatic/Storybook)
- [ ] Performance budgets (Lighthouse CI)
- [ ] Accessibility audit (axe-core)
- [ ] Security audit (OWASP)
- [ ] Dependency review (pnpm audit + Socket.dev)
- [ ] Documentation site (VitePress)

## Ideas Futuras (Backlog)
- [ ] AI-powered recommendations (local, privacy-preserving)
- [ ] Mood-based playlists (local ML)
- [ ] Concert tracking (Songkick/SeatGeek integration)
- [ ] Vinyl collection cataloging (Discogs API)
- [ ] Music learning tools (chords, tempo, key detection)
- [ ] DJ mode (two decks, crossfader, cue points)
- [ ] Karaoke mode (vocals removal, lyrics highlight)
- [ ] Accessibility: Screen reader optimized mode, high contrast, dyslexia font

## Versioning Strategy
- **0.x**: Alpha/Beta, breaking changes frecuentes
- **1.0**: Primera estable, API congelada
- **SemVer**: MAJOR.MINOR.PATCH
- **Release cadence**: ~6 semanas por sprint

## Prioritization Framework
1. **Privacy First**: ¿Respeta la privacidad del usuario?
2. **Local First**: ¿Funciona offline?
3. **User Control**: ¿El usuario decide?
4. **Performance**: ¿Rápido y ligero?
5. **Accessibility**: ¿Usable por todos?
6. **Maintainability**: ¿Código limpio y testeable?