# SONORA - Política de Privacidad y Seguridad

## Principios Fundamentales

**La música pertenece al usuario.** Este es el principio rector de SONORA. No eres el producto; tu música es tuya.

## Lo que NO hacemos

### ❌ Sin Rastreo de Comportamiento
- No registramos qué canciones escuchas
- No creamos perfiles de gusto musical
- No analizamos hábitos de escucha
- No guardamos historial de reproducción en servidores
- No inferimos estado de ánimo, actividad o preferencias

### ❌ Sin Telemetría
- No enviamos datos de uso a servidores
- No reportamos errores automáticamente
- No medimos tiempo de sesión, clicks, navegación
- No usamos Google Analytics, Mixpanel, Amplitude, etc.

### ❌ Sin Fingerprinting
- No identificamos tu dispositivo de forma única
- No usamos canvas fingerprinting, audio fingerprinting
- No correlacionamos sesiones entre dispositivos

### ❌ Sin Publicidad
- No mostramos anuncios de ningún tipo
- No usamos redes publicitarias (Google Ads, Facebook Audience Network, etc.)
- No vendemos datos a anunciantes
- No hay "versión gratuita con anuncios"

### ❌ Sin SDKs de Terceros
- No Facebook Pixel, Google Tag Manager
- No crash reporting automático (Sentry, Bugsnag, etc.)
- No chat widgets (Intercom, Crisp, etc.)
- No fuentes externas que rastreen (Google Fonts se auto-alojan)

## Lo que SÍ hacemos

### ✅ Datos 100% Locales
Tu biblioteca musical, playlists, favoritos, preferencias y configuración **nunca salen de tu dispositivo**.

- **Web**: IndexedDB en tu navegador
- **Desktop (Tauri)**: SQLite en tu carpeta de datos de la app
- **Sync**: Opcional, explícito, bajo tu control (futuro)

### ✅ Importación Explícita
- Tú eliges qué archivos importar mediante selector de archivos
- No escaneamos tu disco automáticamente
- No vigilamos carpetas
- No accedemos a documentos personales sin tu acción expresa

### ✅ Código Abierto y Auditable
- Cliente 100% open source (MIT License)
- Sin código ofuscado ni minificado en producción (source maps disponibles)
- Cualquiera puede auditar qué hace la aplicación
- Builds reproducibles

### ✅ Autenticación Opcional
- **Modo Invitado**: Usa toda la app sin cuenta, datos solo locales
- **Cuenta (futuro)**: Supabase Auth auto-alojado, tú controlas el servidor
- No OAuth obligatorio, no login social forzado

## Almacenamiento Local

### Qué se guarda localmente
| Dato | Ubicación | Propósito |
|------|-----------|-----------|
| Biblioteca musical (metadatos) | IndexedDB / SQLite | Navegación, búsqueda, reproducción |
| Archivos de audio importados | Blob URLs / Filesystem | Reproducción offline |
| Playlists | IndexedDB / SQLite | Organización personal |
| Favoritos | IndexedDB / SQLite | Acceso rápido |
| Preferencias de UI | localStorage | Persistencia de tema, layout |
| Configuración de reproducción | localStorage | Volumen, repeat, shuffle |
| Historial de reproducción (opcional) | IndexedDB | Sección "Recientes" |

### Qué NO se guarda
- Contenido de archivos de audio (solo referencias)
- Datos biométricos, ubicación, contactos
- Portapapeles, teclas pulsadas
- Capturas de pantalla

## Red

### Conexiones de red realizadas
| Destino | Propósito | Cuándo |
|---------|-----------|--------|
| Supabase Auth (auto-alojado) | Login/Registro | Solo si creas cuenta |
| API artistas independientes | Catálogo público | Solo en "Explorar" |
| CDN de arte de álbum | Portadas | Solo si habilitado |

### Conexiones que NO hacemos
- Sin "phone home" al iniciar
- Sin checks de actualización automáticos (opcional)
- Sin telemetría de errores
- Sin pings de keep-alive

## Permisos del Navegador

### Requeridos
- **Almacenamiento**: IndexedDB, localStorage, Cache API
- **Audio**: HTMLAudioElement / Web Audio API

### Opcionales (solo si usas la función)
- **Selector de archivos**: Importar música local
- **Notificaciones**: Alertas de reproducción (futuro)
- **Media Session**: Controles en lock screen (futuro)

### Nunca solicitamos
- Geolocalización
- Cámara / Micrófono
- Contactos
- Bluetooth / USB / NFC
- Portapapeles (lectura)

## Modo Invitado vs Cuenta

### Modo Invitado (Por defecto)
- ✅ Biblioteca local completa
- ✅ Playlists, favoritos
- ✅ Personalización total
- ✅ Reproducción offline
- ❌ Sin sincronización entre dispositivos
- ❌ Sin backup en la nube
- ❌ Sin "Me gusta" persistentes si cambias de navegador

### Cuenta (Opcional, Futuro)
- ✅ Todo lo del modo invitado
- ✅ Sincronización cifrada (E2E)
- ✅ Backup automático cifrado
- ✅ Acceso multi-dispositivo
- ⚠️ Requiere email/contraseña o OAuth
- ⚠️ Metadatos de cuenta en servidor (email, hash password)

## Cumplimiento Legal

### GDPR (UE)
- **Derecho de acceso**: Exporta todos tus datos (JSON)
- **Derecho de rectificación**: Edita tu perfil/cuenta
- **Derecho de supresión**: "Eliminar todos los datos" en Ajustes > Privacidad
- **Derecho de portabilidad**: Exporta biblioteca (JSON + archivos)
- **Derecho de oposición**: No hay procesamiento para oponerse (todo local)
- **Privacidad por diseño**: Arquitectura local-first
- **Privacidad por defecto**: Modo invitado sin cuenta

### CCPA (California)
- No vendemos información personal
- No compartimos con terceros
- Derecho a saber: esta documentación
- Derecho a eliminar: botón "Eliminar todos los datos"
- No discriminación: misma funcionalidad gratis

### LGPD (Brasil)
- Bases legales: Consentimiento (cuenta), Interés legítimo (funcionamiento app)
- DPO: No requerido (procesamiento local)
- Relatório de impacto: No aplica (sin datos sensibles)

## Seguridad Técnica

### Frontend
- **CSP**: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' [supabase-url];`
- **HTTPS obligatorio** en producción
- **Subresource Integrity** para dependencias CDN
- **No inline scripts** (excepto styles para theming dinámico)
- **Trusted Types** para prevenir XSS DOM

### Almacenamiento
- **IndexedDB**: Same-origin policy, aislado por origen
- **localStorage**: Solo preferencias UI, sin datos sensibles
- **SessionStorage**: No usado
- **Cookies**: Solo auth token (HttpOnly, Secure, SameSite=Strict) si hay cuenta

### Criptografía (Futuro Sync)
- **E2E Encryption**: AES-256-GCM para datos sincronizados
- **Key Derivation**: Argon2id para password → key
- **Key Exchange**: X25519 + Ed25519 para device-to-device
- **No keys en frontend**: Solo derivadas en memoria

## Transparencia

### Lo que SÍ sabemos (si tienes cuenta)
- Email (para login/recuperación)
- Hash de contraseña (bcrypt/argon2)
- Último login (timestamp)
- Dispositivos autorizados (para revocar)

### Lo que NUNCA sabemos
- Qué música tienes
- Qué escuchas
- Cuándo escuchas
- Tus playlists
- Tus favoritos
- Tus preferencias de UI
- Tu historial

## Verificación

### Cómo verificar tú mismo
1. **Código abierto**: `github.com/tu-usuario/sonora`
2. **Build reproducible**: `pnpm build` genera mismos hashes
3. **Network tab**: Abre DevTools → Network, usa la app, verás 0 requests a tracking
4. **Storage tab**: Application → IndexedDB/localStorage, verás solo tus datos
5. **Sin minificación ofuscada**: Source maps incluidos en build

### Auditorías
- Código revisable en GitHub
- Dependencias auditadas con `pnpm audit`
- Actualizaciones de seguridad automáticas (Dependabot)

## Contacto

¿Preguntas sobre privacidad?
- GitHub Issues: `github.com/tu-usuario/sonora/issues`
- Email: `privacidad@sonora.app` (futuro)

## Cambios en esta Política

- Cualquier cambio requerirá notificación en la app
- Versión anterior siempre accesible en Git history
- No cambios retroactivos que reduzcan privacidad

---

**Versión**: 1.0
**Fecha**: 2026
**Licencia**: CC0 (Dominio público) - Libre para copiar y adaptar