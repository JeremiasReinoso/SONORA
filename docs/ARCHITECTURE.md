# SONORA - Arquitectura Técnica

## Visión General

SONORA es una plataforma musical web construida con arquitectura modular, preparada para:
- Aplicación web (React + Vite + TypeScript)
- Aplicación de escritorio (Tauri 2)
- PWA instalable
- Funcionamiento offline-first

## Estructura del Monorepo

```
sonora/
├── apps/
│   └── web/                 # Aplicación React principal
├── packages/
│   ├── ui/                  # Design System components
│   ├── player/              # Audio engine abstraction
│   ├── library/             # Music library management
│   ├── themes/              # Theme system & tokens
│   └── shared/              # Shared types & utilities
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PRIVACY.md
│   └── ROADMAP.md
├── pnpm-workspace.yaml
├── package.json
└── tsconfig.base.json
```

## Principios Arquitectónicos

### 1. Clean Architecture / Hexagonal
- **Dominio**: Tipos, entidades, reglas de negocio en `@sonora/shared`, `@sonora/library`, `@sonora/player`
- **Aplicación**: Stores (Zustand), hooks, providers en `apps/web/src/features/*`
- **Infraestructura**: IndexedDB adapter, HTMLAudioEngine, CSS variables
- **Presentación**: Componentes React, páginas, layouts

### 2. Separación de Responsabilidades
- **Packages**: Lógica reutilizable, sin dependencias de React
- **Features**: Funcionalidades completas con UI, estado, routing
- **Components**: UI primitives sin lógica de negocio
- **Hooks**: Lógica de presentación reutilizable

### 3. Dependency Inversion
- Interfaces en `types.ts`
- Implementaciones inyectables (AudioEngine, StorageAdapter)
- Stores como fuentes de verdad únicas

## Packages Detallados

### @sonora/shared
Tipos base, utilidades, constantes:
- Branded types (ID, Timestamp, TimeSeconds, VolumeLevel)
- Result types para manejo de errores
- Utilidades: formatTime, debounce, clamp, cn, etc.

### @sonora/themes
Design System tokens y theming:
- CSS Variables para todos los tokens
- Paleta Neo-Brutalism (Lime #D9FF43, Negro #171717, Crema #F5F0E8)
- ThemeConfig para personalización completa
- Persistencia en localStorage
- Export/Import JSON

### @sonora/ui
Componentes React del Design System:
- Button, Input, Card, Avatar, Badge
- Tooltip, Dropdown, Modal, Toast
- Progress, Slider, Tabs, NavItem
- Skeleton, EmptyState
- Estilos CSS modulares con variables

### @sonora/player
Motor de audio abstraído:
- **AudioEngine interface**: HTMLAudioElement + WebAudioAPI ready
- **QueueManager**: Cola, shuffle, repeat, history
- **Zustand Store**: Estado global reactivo
- **Hooks**: usePlayer, useQueue, usePlaybackControls, useVolume

### @sonora/library
Gestión de biblioteca musical:
- **Types**: LibraryTrack, LibraryAlbum, LibraryArtist, LibraryPlaylist
- **Scanner**: Extracción metadatos (ID3, MP4, Vorbis)
- **StorageAdapter**: Interface para IndexedDB (web) / SQLite (desktop)
- **IndexedDBAdapter**: Implementación web con idb

## Estado Global (Zustand)

### Player Store (`@sonora/player/store.ts`)
- currentTrack, queue, queueIndex
- playbackState, currentTime, duration
- volume, muted, repeat, shuffle, playbackRate
- Actions: play, pause, next, previous, seek, addToQueue, etc.

### Sidebar Store (`features/dashboard/SidebarStore.ts`)
- collapsed, mobileVisible, activeSection
- Persistencia en localStorage

### Theme Store (`features/settings/ThemeProvider.tsx`)
- ThemeConfig completo
- applyTheme() aplica CSS variables en runtime
- Watch system theme changes

## Routing

React Router v6 con lazy loading:
- Rutas públicas: /login, /register, /recovery, /verify
- Rutas principales: /home, /explore, /search, /library, /albums, /artists, /favorites, /playlists, /settings
- Code splitting automático con React.lazy + Suspense

## Audio Engine

### HTMLAudioEngine (Implementación actual)
- HTMLAudioElement nativo
- Soporte crossfade
- Preload next track
- Eventos: play, pause, ended, timeupdate, loadedmetadata, error
- Object URLs para archivos locales

### WebAudioEngine (Futuro)
- AudioContext para ecualizador, visualización, efectos
- Mismo interface AudioEngine

## Almacenamiento

### Web: IndexedDB
- Stores: tracks, albums, artists, playlists, importJobs, favorites, metadata
- Índices para consultas eficientes
- Transacciones atómicas

### Desktop (Tauri): SQLite
- Mismo interface StorageAdapter
- Migraciones automáticas
- Backup/restauración

## Theming System

### CSS Variables (Runtime)
```css
:root {
  --bg-primary: var(--color-surface-100);
  --text-primary: var(--color-neutral-900);
  --accent-primary: var(--color-primary-400);
  /* ... 200+ variables */
}
```

### ThemeConfig (TypeScript)
```typescript
interface ThemeConfig {
  mode: 'light' | 'dark' | 'system';
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: number;
  uiScale: number;
  cardStyle: 'flat' | 'elevated' | 'outlined';
  animations: boolean;
  backgroundPattern: 'none' | 'dots' | 'grid' | 'lines';
  sidebarState: 'expanded' | 'collapsed';
  customProperties: Record<CSSCustomProperty, string>;
}
```

## Responsive Design

Breakpoints:
- xs: 0px
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

Sidebar:
- Desktop: Expandido (256px) / Contraído (72px)
- Tablet/Mobile: Overlay (288px)

Player:
- Desktop: 88px altura
- Mobile: 96px altura

Grids adaptativos con CSS Grid + media queries.

## Accesibilidad

- Semantic HTML5
- ARIA labels, roles, states
- Focus visible styles
- Keyboard navigation
- Reduced motion support
- High contrast support
- Screen reader announcements (toasts, live regions)

## Seguridad y Privacidad

- No tracking, no analytics
- No third-party scripts
- localStorage solo para preferencias
- Credenciales nunca en frontend
- HTTPS only en producción
- CSP headers
- Sanitización de metadatos de archivos

## Build & Deploy

### Development
```bash
pnpm dev          # Vite dev server puerto 3000
pnpm typecheck    # TypeScript strict check
pnpm lint         # ESLint
pnpm format       # Prettier
```

### Production
```bash
pnpm build        # tsc -b && vite build
pnpm preview      # Preview build
```

Output: `apps/web/dist/` - Static files ready for any static host.

### Tauri 2 Integration
- `tauri.conf.json` en `apps/web/`
- Frontend dist como recursos estáticos
- Backend Rust para SQLite, filesystem, system tray
- Mismo código compartido via packages

## Testing Strategy

- Unit: Vitest para stores, utils, hooks
- Component: React Testing Library
- E2E: Playwright para flujos críticos
- Visual: Storybook para design system

## Performance

- Code splitting por ruta (React.lazy)
- Tree shaking (ESM)
- CSS variables (sin runtime overhead)
- Virtual scrolling para listas grandes (futuro)
- Service Worker para offline (PWA)
- Image lazy loading nativo

## Extensibilidad

### Plugins (Futuro)
- Interface Plugin para extensiones
- Permisos granulares
- Sandboxed execution

### Themes
- Export/Import JSON
- Marketplace de temas (futuro)
- CSS custom properties para overrides

### Audio Sources
- Local files (actual)
- Independent artists API (futuro)
- Streaming services via plugins (futuro)