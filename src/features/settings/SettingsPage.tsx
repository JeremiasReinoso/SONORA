/**
 * Settings Page - Theme Customizer & Preferences
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Palette,
  Layout,
  Sun,
  Moon,
  Monitor,
  ChevronRight,
  Download,
  Upload,
  Trash2,
  RotateCcw,
  Info,
  Shield,
  Database,
  Key,
  Bell,
  Globe,
  User,
  Music,
  Headphones,
  Sun as SunIcon,
  Moon as MoonIcon,
  Monitor as MonitorIcon,
} from 'lucide-react';
import type { ThemeConfig } from '@sonora/shared';

// Local theme functions to avoid package resolution issues
const THEME_STORAGE_KEY = 'sonora-theme';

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
  customProperties: Record<string, string>;
}

const DEFAULT_THEME: ThemeConfig = {
  mode: 'system',
  primaryColor: '#D9FF43',
  secondaryColor: '#171717',
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 16,
  uiScale: 1,
  cardStyle: 'elevated',
  animations: true,
  backgroundPattern: 'none',
  sidebarState: 'expanded',
  customProperties: {}
};

function getEffectiveThemeMode(mode: 'light' | 'dark' | 'system'): 'light' | 'dark' {
  if (mode === 'system') {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
  return mode;
}

function applyTheme(theme: ThemeConfig): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const effectiveMode = getEffectiveThemeMode(theme.mode);

  root.setAttribute('data-theme', effectiveMode);

  Object.entries(theme.customProperties).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  root.style.setProperty('--color-primary-400', theme.primaryColor);
  root.style.setProperty('--accent-primary', theme.primaryColor);
  root.style.setProperty('--color-neutral-900', theme.secondaryColor);
  root.style.setProperty('--accent-secondary', theme.secondaryColor);
  root.style.setProperty('--border-primary', theme.secondaryColor);
  root.style.setProperty('--font-family-sans', theme.fontFamily);
  root.style.setProperty('font-size', `${theme.fontSize}px`);
  root.style.setProperty('--ui-scale', String(theme.uiScale));
  root.style.setProperty('--card-style', theme.cardStyle);

  if (!theme.animations) {
    root.style.setProperty('--duration-fast', '0ms');
    root.style.setProperty('--duration-normal', '0ms');
    root.style.setProperty('--duration-slow', '0ms');
    root.style.setProperty('--duration-slower', '0ms');
  }

  root.style.setProperty('--bg-pattern', theme.backgroundPattern);
  root.style.setProperty('--sidebar-state', theme.sidebarState);
}

function loadTheme(): ThemeConfig {
  if (typeof window === 'undefined') return DEFAULT_THEME;

  try {
    const stored = localStorage.getItem('sonora-theme');
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<ThemeConfig>;
      return { ...DEFAULT_THEME, ...parsed };
    }
  } catch {
    // Ignore parse errors
  }
  return DEFAULT_THEME;
}

function saveTheme(theme: ThemeConfig): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem('sonora-theme', JSON.stringify(theme));
  } catch {
    // Ignore storage errors (private browsing, quota exceeded)
  }
}

function exportTheme(theme: ThemeConfig): string {
  return JSON.stringify(theme, null, 2);
}

function importTheme(json: string): ThemeConfig {
  try {
    const parsed = JSON.parse(json) as Partial<ThemeConfig>;
    return { ...DEFAULT_THEME, ...parsed };
  } catch {
    return DEFAULT_THEME;
  }
}

function watchSystemTheme(callback: (mode: 'light' | 'dark') => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = (e: MediaQueryListEvent) => callback(e.matches ? 'dark' : 'light');

  mediaQuery.addEventListener('change', handler);
  return () => mediaQuery.removeEventListener('change', handler);
}

function initTheme(): ThemeConfig {
  const theme = loadTheme();
  applyTheme(theme);
  return theme;
}

// Local Toggle component to avoid package resolution issues
interface ToggleProps extends React.HTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  defaultChecked?: boolean;
}

function Toggle({ checked, defaultChecked, disabled, className = '', ...props }: React.HTMLAttributes<HTMLInputElement> & { checked?: boolean; defaultChecked?: boolean }) {
  return (
    <label className={`toggle ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        className="toggle-input"
      />
      <span className="toggle-thumb" aria-hidden="true" />
    </label>
  );
}

const FONT_OPTIONS = [
  { value: 'Inter, system-ui, sans-serif', label: 'Inter (Predeterminado)', preview: 'Inter' },
  { value: 'system-ui, -apple-system, sans-serif', label: 'Sistema', preview: 'Sistema' },
  { value: 'Georgia, serif', label: 'Georgia', preview: 'Georgia' },
  { value: '"Times New Roman", serif', label: 'Times New Roman', preview: 'Times' },
  { value: '"Courier New", monospace', label: 'Courier New (Mono)', preview: 'Mono' },
  { value: '"Space Grotesk", sans-serif', label: 'Space Grotesk', preview: 'Space Grotesk' }
];

const CARD_STYLES = [
  { value: 'elevated', label: 'Elevada (Sombra)', icon: <Layout size={16} /> },
  { value: 'flat', label: 'Plana', icon: <Layout size={16} /> },
  { value: 'outlined', label: 'Con borde', icon: <Layout size={16} /> }
];

const BG_PATTERNS = [
  { value: 'none', label: 'Ninguno', icon: <Layout size={16} /> },
  { value: 'dots', label: 'Puntos', icon: <Layout size={16} /> },
  { value: 'grid', label: 'Cuadricula', icon: <Layout size={16} /> },
  { value: 'lines', label: 'Lineas', icon: <Layout size={16} /> }
];

const MODES = [
  { value: 'light', label: 'Claro', icon: <SunIcon size={20} />, desc: 'Fondo claro siempre' },
  { value: 'dark', label: 'Oscuro', icon: <MoonIcon size={20} />, desc: 'Fondo oscuro siempre' },
  { value: 'system', label: 'Automatico', icon: <MonitorIcon size={20} />, desc: 'Sigue la preferencia del sistema' }
];

// Icon components for buttons to avoid JSX in props issues
const databaseIcon = <Database size={18} />;
const trash2Icon = <Trash2 size={18} />;
const downloadIcon = <Download size={18} />;
const uploadIcon = <Upload size={18} />;
const resetIcon = <RotateCcw size={18} />;
const keyIcon = <Key size={18} />;
const userIcon = <User size={18} />;
const shieldIcon = <Shield size={18} />;
// Globe icon for connections
const globeIcon18 = <Globe size={18} />;

function ColorPicker({ label, value, onChange, className = '' }: { label: string; value: string; onChange: (value: string) => void; className?: string }) {
  return (
    <div className={className}>
      <label className="form-label">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded border-2 border-neutral-300 dark:border-neutral-700 cursor-pointer"
          aria-label={label}
        />
        <Input value={value} onChange={(e) => onChange(e.target.value)} className="flex-1 max-w-xs font-mono text-sm" />
      </div>
    </div>
  );
}

function SelectOption({ value, label, selected, onClick, icon, preview }: { value: string; label: string; selected: boolean; onClick: () => void; icon?: React.ReactNode; preview?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full p-3 rounded-lg border-2 transition-all text-left flex items-center gap-3 ${
        selected
          ? 'border-primary-400 bg-primary-50 dark:bg-primary-900/30'
          : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
      }`}
    >
      {icon && <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded bg-neutral-100 dark:bg-neutral-800">{icon}</span>}
      <div className="flex-1">
        <p className="font-medium text-primary">{label}</p>
        {preview && <p className="text-sm text-tertiary" style={{ fontFamily: preview }}>{preview}</p>}
      </div>
      {selected && <ChevronRight size={18} className="text-primary-400" />}
    </button>
  );
}

function AppearanceTab({ theme, updateTheme }: { theme: ThemeConfig; updateTheme: (updates: Partial<ThemeConfig>) => void }) {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader title="Colores" subtitle="Personaliza la paleta de colores principal" />
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ColorPicker
              label="Color principal"
              value={theme.primaryColor}
              onChange={(value) => updateTheme({ ...theme, primaryColor: value })}
            />
            <ColorPicker
              label="Color secundario"
              value={theme.secondaryColor}
              onChange={(value) => updateTheme({ ...theme, secondaryColor: value })}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              '#D9FF43', '#00FF88', '#FF6B6B', '#4ECDC4', '#FFD93D',
              '#6C5CE7', '#FD79A8', '#00CEC9', '#FDCB6E', '#E17055'
            ].map(color => (
              <button
                key={color}
                type="button"
                onClick={() => updateTheme({ ...theme, primaryColor: color })}
                className={`w-8 h-8 rounded border-2 transition-all ${
                  theme.primaryColor.toLowerCase() === color.toLowerCase()
                    ? 'border-primary-400 scale-110'
                    : 'border-neutral-300 dark:border-neutral-700 hover:scale-105'
                }`}
                style={{ backgroundColor: color }}
                aria-label={`Color principal: ${color}`}
                aria-pressed={theme.primaryColor.toLowerCase() === color.toLowerCase()}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Tipografia" subtitle="Elige la fuente y tamanio de la interfaz" />
        <CardContent className="space-y-4">
          <div>
            <label className="form-label">Familia de fuente</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {FONT_OPTIONS.map(font => (
                <SelectOption
                  key={font.value}
                  value={font.value}
                  label={font.label}
                  preview={font.preview}
                  selected={theme.fontFamily === font.value}
                  onClick={() => updateTheme({ ...theme, fontFamily: font.value })}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="form-label flex items-center justify-between">
              Tamanio base: <span className="font-mono text-primary">{theme.fontSize}px</span>
            </label>
            <input
              type="range"
              min="12"
              max="24"
              value={theme.fontSize}
              onChange={(e) => updateTheme({ ...theme, fontSize: parseInt(e.target.value) })}
              className="w-full"
              aria-label="Tamanio de fuente base"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Modo de color" subtitle="Elige entre tema claro, oscuro o automatico" />
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MODES.map(mode => (
              <SelectOption
                key={mode.value}
                value={mode.value}
                label={mode.label}
                icon={mode.icon}
                selected={theme.mode === mode.value}
                onClick={() => updateTheme({ ...theme, mode: mode.value as any })}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Fondo de la aplicacion" subtitle="Patron de fondo decorativo" />
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {BG_PATTERNS.map(pattern => (
              <SelectOption
                key={pattern.value}
                value={pattern.value}
                label={pattern.label}
                icon={pattern.icon}
                selected={theme.backgroundPattern === pattern.value}
                onClick={() => updateTheme({ ...theme, backgroundPattern: pattern.value as any })}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Importar / Exportar tema" subtitle="Guarda y comparte tus configuraciones" />
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" leftIcon={downloadIcon} onClick={handleExport}>
              Exportar tema
            </Button>
            <Button variant="secondary" leftIcon={uploadIcon} onClick={() => setImportModalOpen(true)}>
              Importar tema
            </Button>
            <Button variant="ghost" leftIcon={resetIcon} onClick={handleReset}>
              Restablecer
            </Button>
          </div>
          <p className="text-sm text-tertiary">
            Los temas se exportan como archivos JSON que incluyen colores, tipografia, espaciado y preferencias de interfaz.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function InterfaceTab({ theme, updateTheme }: { theme: ThemeConfig; updateTheme: (updates: Partial<ThemeConfig>) => void }) {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader title="Escala de interfaz" subtitle="Ajusta el tamanio general de los elementos" />
        <CardContent>
          <label className="form-label flex items-center justify-between">
            Escala: <span className="font-mono text-primary">{Math.round(theme.uiScale * 100)}%</span>
          </label>
          <input
            type="range"
            min="0.8"
            max="1.3"
            step="0.05"
            value={theme.uiScale}
            onChange={(e) => updateTheme({ ...theme, uiScale: parseFloat(e.target.value) })}
            className="w-full"
            aria-label="Escala de interfaz"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Estilo de tarjetas" subtitle="Define como se ven las tarjetas en la interfaz" />
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {CARD_STYLES.map(style => (
              <SelectOption
                key={style.value}
                value={style.value}
                label={style.label}
                icon={style.icon}
                selected={theme.cardStyle === style.value}
                onClick={() => updateTheme({ ...theme, cardStyle: style.value as any })}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Animaciones" subtitle="Activa o desactiva las transiciones y animaciones" />
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Animaciones activadas</p>
              <p className="text-sm text-tertiary">Transiciones suaves en botones, tarjetas y modales</p>
            </div>
            <Toggle
              checked={theme.animations}
              onChange={(checked) => updateTheme({ ...theme, animations: checked })}
              aria-label="Activar animaciones"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Barra lateral" subtitle="Comportamiento de la navegacion lateral" />
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Contraida por defecto</p>
              <p className="text-sm text-tertiary">La barra lateral se muestra contraida al iniciar</p>
            </div>
            <Toggle
              checked={theme.sidebarState === 'collapsed'}
              onChange={(checked) => updateTheme({ ...theme, sidebarState: checked ? 'collapsed' : 'expanded' })}
              aria-label="Barra lateral contraida"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PlaybackTab({ theme, updateTheme }: { theme: ThemeConfig; updateTheme: (updates: Partial<ThemeConfig>) => void }) {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader title="Calidad de audio" subtitle="Configura la calidad de reproduccion" />
        <CardContent className="space-y-4">
          <div>
            <label className="form-label">Calidad de streaming</label>
            <select className="form-input max-w-xs" defaultValue="high">
              <option value="low">Baja (96 kbps)</option>
              <option value="normal">Normal (160 kbps)</option>
              <option value="high">Alta (320 kbps)</option>
              <option value="lossless">Sin perdida (FLAC)</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Normalizacion de volumen</p>
              <p className="text-sm text-tertiary">Reproduce todas las canciones al mismo volumen</p>
            </div>
            <Toggle checked={false} onChange={() => {}} aria-label="Normalizacion de volumen" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Crossfade</p>
              <p className="text-sm text-tertiary">Transicion suave entre canciones</p>
            </div>
            <input type="range" min="0" max="12" step="1" defaultValue="0" className="w-48" aria-label="Duracion del crossfade en segundos" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Comportamiento" subtitle="Como se comporta el reproductor" />
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Reproduccion automatica</p>
              <p className="text-sm text-tertiary">Continuar reproduciendo musica similar al terminar la cola</p>
            </div>
            <Toggle checked={true} onChange={() => {}} aria-label="Reproduccion automatica" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Reproducir al hacer clic</p>
              <p className="text-sm text-tertiary">Iniciar reproduccion al hacer clic en una cancion</p>
            </div>
            <Toggle checked={true} onChange={() => {}} aria-label="Reproducir al hacer clic" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function LibraryTab({ theme, updateTheme }: { theme: ThemeConfig; updateTheme: (updates: Partial<ThemeConfig>) => void }) {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader title="Importacion de musica" subtitle="Configura como se importan tus archivos locales" />
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Extraer metadatos automaticamente</p>
              <p className="text-sm text-tertiary">Leer etiquetas ID3, portada, etc. al importar</p>
            </div>
            <Toggle checked={true} onChange={() => {}} aria-label="Extraer metadatos" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Buscar portada en linea</p>
              <p className="text-sm text-tertiary">Si el archivo no tiene portada, buscar en bases de datos publicas</p>
            </div>
            <Toggle checked={false} onChange={() => {}} aria-label="Buscar portada en linea" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Organizar archivos importados</p>
              <p className="text-sm text-tertiary">Mover archivos a la carpeta de la biblioteca (solo escritorio)</p>
            </div>
            <Toggle checked={false} onChange={() => {}} aria-label="Organizar archivos" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Formatos soportados" subtitle="Extensiones de archivo que se pueden importar" />
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {['MP3', 'FLAC', 'OGG', 'WAV', 'M4A', 'AAC', 'OPUS'].map(fmt => (
              <span key={fmt} className="badge badge-secondary">{fmt}</span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AccountTab() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader title="Cuenta" subtitle="Gestiona tu cuenta y perfil" />
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
            <div className="avatar avatar-xl bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
              <Music size={28} />
            </div>
            <div>
              <p className="font-semibold text-primary">Usuario Invitado</p>
              <p className="text-sm text-tertiary">Modo invitado - Sin sincronizacion</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" leftIcon={keyIcon} asChild>
              <Link to="/login">Iniciar sesion</Link>
            </Button>
            <Button variant="secondary" leftIcon={userIcon} asChild>
              <Link to="/register">Crear cuenta</Link>
            </Button>
          </div>
          <p className="text-sm text-tertiary">
            Inicia sesion para sincronizar tus favoritos, playlists y preferencias entre dispositivos.
            El modo invitado mantiene todos los datos localmente en este navegador.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Conexiones" subtitle="Servicios vinculados a tu cuenta" />
        <CardContent>
          <div className="space-y-3">
            {[
              { name: 'Google', icon: globeIcon18, connected: false },
              { name: 'Apple', icon: globeIcon18, connected: false },
              { name: 'Discord', icon: globeIcon18, connected: false }
            ].map(service => (
              <div key={service.name} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center">
                    {service.icon}
                  </div>
                  <div>
                    <p className="font-medium text-primary">{service.name}</p>
                    <p className="text-sm text-tertiary">{service.connected ? 'Conectado' : 'No conectado'}</p>
                  </div>
                </div>
                <Button variant={service.connected ? 'ghost' : 'secondary'} size="sm">
                  {service.connected ? 'Desconectar' : 'Conectar'}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PrivacyTab() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader title="Privacidad y datos" subtitle="SONORA respeta tu privacidad por diseno" />
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {[
              { title: 'Sin rastreo', desc: 'No recopilamos habitos de escucha ni creamos perfiles de comportamiento', icon: <Shield size={20} /> },
              { title: 'Sin telemetria', desc: 'No enviamos datos de uso a servidores externos', icon: <Database size={20} /> },
              { title: 'Datos locales', desc: 'Tu biblioteca y preferencias permanecen en tu dispositivo', icon: <Key size={20} /> },
              { title: 'Sin publicidad', desc: 'No mostramos anuncios ni usamos redes publicitarias', icon: <Bell size={20} /> },
              { title: 'Codigo abierto', desc: 'El cliente es de codigo abierto y auditable', icon: <Info size={20} /> }
            ].map(item => (
              <div key={item.title} className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-800 dark:text-primary-200">
                  {item.icon}
                </div>
                <div>
                  <p className="font-medium text-primary">{item.title}</p>
                  <p className="text-sm text-tertiary">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Configuracion de privacidad" subtitle="Controla que datos se almacenan localmente" />
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Historial de reproduccion local</p>
              <p className="text-sm text-tertiary">Guardar que canciones has reproducido para 'Recientes'</p>
            </div>
            <Toggle checked={true} onChange={() => {}} aria-label="Historial de reproduccion" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Estadisticas de escucha</p>
              <p className="text-sm text-tertiary">Contar reproducciones para 'Mas escuchadas'</p>
            </div>
            <Toggle checked={false} onChange={() => {}} aria-label="Estadisticas de escucha" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Datos de biblioteca</p>
              <p className="text-sm text-tertiary">Mantener metadatos de archivos importados</p>
            </div>
            <Toggle checked={true} onChange={() => {}} aria-label="Datos de biblioteca" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Eliminar todos los datos" subtitle="Borra permanentemente tu biblioteca y preferencias locales" />
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-error-50 dark:bg-error-900/30 border border-error-200 dark:border-error-800 rounded-lg">
            <div>
              <p className="font-medium text-error">Eliminar datos locales</p>
              <p className="text-sm text-tertiary">Esta accion no se puede deshacer. Se eliminaran todas las canciones importadas, playlists, favoritos y preferencias.</p>
            </div>
            <Button variant="danger" onClick={() => {}}>Eliminar todo</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AdvancedTab() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader title="Desarrollador" subtitle="Opciones para desarrolladores y usuarios avanzados" />
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Modo desarrollador</p>
              <p className="text-sm text-tertiary">Habilitar logs de depuracion y herramientas de desarrollo</p>
            </div>
            <Toggle checked={false} onChange={() => {}} aria-label="Modo desarrollador" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Web Audio API</p>
              <p className="text-sm text-tertiary">Usar Web Audio API en lugar de HTMLAudioElement (experimental)</p>
            </div>
            <Toggle checked={false} onChange={() => {}} aria-label="Web Audio API" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary">Ecualizador</p>
              <p className="text-sm text-tertiary">Habilitar ecualizador grafico (requiere Web Audio API)</p>
            </div>
            <Toggle checked={false} onChange={() => {}} aria-label="Ecualizador" disabled />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Datos y almacenamiento" subtitle="Gestiona el almacenamiento local" />
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
              <p className="font-mono text-2xl text-primary" id="storage-used">Calculando...</p>
              <p className="text-sm text-tertiary">Almacenamiento usado</p>
            </div>
            <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
              <p className="font-mono text-2xl text-primary">~50 MB</p>
              <p className="text-sm text-tertiary">Cuota disponible</p>
            </div>
            <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
              <p className="font-mono text-2xl text-primary">IndexedDB</p>
              <p className="text-sm text-tertiary">Motor de almacenamiento</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" leftIcon={databaseIcon}>Ver detalles</Button>
            <Button variant="ghost" leftIcon={trash2Icon}>Limpiar cache</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Acerca de" subtitle="Informacion de la aplicacion" />
        <CardContent>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-tertiary">Nombre</dt><dd className="font-medium text-primary">SONORA</dd></div>
            <div className="flex justify-between"><dt className="text-tertiary">Version</dt><dd className="font-mono text-primary">0.1.0 (Sprint 01)</dd></div>
            <div className="flex justify-between"><dt className="text-tertiary">Motor</dt><dd className="font-mono text-primary">React 18 + Vite + TypeScript</dd></div>
            <div className="flex justify-between"><dt className="text-tertiary">Arquitectura</dt><dd className="font-mono text-primary">Monorepo con pnpm workspaces</dd></div>
            <div className="flex justify-between"><dt className="text-tertiary">Licencia</dt><dd className="font-mono text-primary">MIT</dd></div>
            <div className="flex justify-between"><dt className="text-tertiary">Filosofia</dt><dd className="font-medium text-primary">Music belongs to you</dd></div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}

export function SettingsPage() {
  const [theme, setTheme] = useState<ThemeConfig>(() => loadTheme());
  const [activeTab, setActiveTab] = useState('appearance');
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importJson, setImportJson] = useState('');
  const [importError, setImportError] = useState('');

  const applyTheme = useCallback((theme: ThemeConfig) => {
    applyTheme(theme);
  }, []);

  const updateTheme = useCallback((updates: Partial<ThemeConfig>) => {
    setTheme(prev => {
      const newTheme = { ...prev, ...updates };
      saveTheme(newTheme);
      applyTheme(newTheme);
      return newTheme;
    });
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  const handleExport = () => {
    const json = exportTheme(theme);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sonora-theme-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const imported = importTheme(importJson);
      updateTheme(imported);
      setImportModalOpen(false);
      setImportJson('');
      setImportError('');
    } catch {
      setImportError('Archivo de tema invalido');
    }
  };

  const handleReset = () => {
    updateTheme(DEFAULT_THEME);
  };

  const tabs = useMemo<TabItem[]>(() => [
    { id: 'appearance', label: 'Apariencia', icon: <Palette size={18} />, content: <AppearanceTab theme={theme} updateTheme={updateTheme} /> },
    { id: 'interface', label: 'Interfaz', icon: <Layout size={18} />, content: <InterfaceTab theme={theme} updateTheme={updateTheme} /> },
    { id: 'playback', label: 'Reproduccion', icon: <Music size={18} />, content: <PlaybackTab theme={theme} updateTheme={updateTheme} /> },
    { id: 'library', label: 'Biblioteca', icon: <Database size={18} />, content: <LibraryTab theme={theme} updateTheme={updateTheme} /> },
    { id: 'account', label: 'Cuenta', icon: <User size={18} />, content: <AccountTab /> },
    { id: 'privacy', label: 'Privacidad', icon: <Shield size={18} />, content: <PrivacyTab /> },
    { id: 'advanced', label: 'Avanzado', icon: <Key size={18} />, content: <AdvancedTab /> }
  ], []);

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Ajustes</h1>
        <p className="page-subtitle">Personaliza tu experiencia en SONORA</p>
      </header>

      <Tabs
        items={tabs}
        defaultActive={activeTab}
        onChange={setActiveTab}
        variant="line"
      />

      {/* Export Modal */}
      <Modal open={exportModalOpen} onClose={() => setExportModalOpen(false)} title="Exportar tema" size="sm">
        <p className="text-secondary">El tema se descargara automaticamente como archivo JSON.</p>
        <div className="modal-footer">
          <Button variant="primary" onClick={handleExport} leftIcon={downloadIcon}>Descargar</Button>
        </div>
      </Modal>

      {/* Import Modal */}
      <Modal open={importModalOpen} onClose={() => { setImportModalOpen(false); setImportJson(''); setImportError(''); }} title="Importar tema" size="md">
        <form onSubmit={handleImport} className="space-y-4">
          <div>
            <label htmlFor="import-json" className="form-label">Archivo JSON del tema</label>
            <textarea
              id="import-json"
              value={importJson}
              onChange={(e) => { setImportJson(e.target.value); setImportError(''); }}
              placeholder='Pega aqui el JSON del tema exportado...'
              className="form-input font-mono text-sm min-h-[150px]"
              rows={8}
            />
            {importError && <p className="form-error">{importError}</p>}
          </div>
          <div className="modal-footer">
            <Button type="button" variant="secondary" onClick={() => { setImportModalOpen(false); setImportJson(''); }}>Cancelar</Button>
            <Button type="submit" variant="primary" leftIcon={uploadIcon} disabled={!importJson.trim()}>Importar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}