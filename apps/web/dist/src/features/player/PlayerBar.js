import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Player Bar - Persistent bottom player
 */
import { useRef, useCallback } from 'react';
import { usePlayer } from '@sonora/player';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, ListMusic, Volume2, VolumeX, Heart, HeartOff, MoreHorizontal } from 'lucide-react';
import { Button, Slider, Tooltip } from '@sonora/ui';
export function PlayerBar() {
    const { currentTrack, state, currentTime, duration, volume, muted, repeat, shuffle, progress, formattedTime, play, pause, togglePlay, next, previous, seek, setVolume, toggleMute, setRepeat, toggleShuffle } = usePlayer();
    const progressRef = useRef(null);
    const volumeRef = useRef(null);
    // Handle progress bar click
    const handleProgressClick = useCallback((e) => {
        if (!progressRef.current)
            return;
        const rect = progressRef.current.getBoundingClientRect();
        const percentage = (e.clientX - rect.left) / rect.width;
        seek((percentage * duration));
    }, [duration, seek]);
    // Handle volume slider
    const handleVolumeChange = useCallback((value) => {
        setVolume(value);
    }, [setVolume]);
    if (!currentTrack) {
        return (_jsx("div", { className: "player-bar flex items-center justify-center", role: "region", "aria-label": "Reproductor", children: _jsx("div", { className: "text-tertiary text-sm", children: "No hay nada reproduci\u00E9ndose" }) }));
    }
    return (_jsx("div", { className: "player-bar", role: "region", "aria-label": "Reproductor de m\u00FAsica", children: _jsxs("div", { className: "flex h-full items-center gap-4 px-4", children: [_jsxs("div", { className: "flex items-center gap-3 min-w-0 flex-shrink-0", children: [_jsx("img", { src: currentTrack.artworkUrl || '/placeholder-album.jpg', alt: "", className: "w-14 h-14 rounded object-cover flex-shrink-0", loading: "lazy" }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "font-medium text-primary truncate", children: currentTrack.title }), _jsx("p", { className: "text-sm text-secondary truncate", children: currentTrack.artist })] })] }), _jsx(Tooltip, { content: "A\u00F1adir a favoritos", position: "top", children: _jsx(Button, { variant: "ghost", size: "sm", className: currentTrack.favorite ? 'text-error' : '', "aria-label": currentTrack.favorite ? 'Quitar de favoritos' : 'Añadir a favoritos', "aria-pressed": currentTrack.favorite, children: currentTrack.favorite ? _jsx(Heart, { size: 18 }) : _jsx(HeartOff, { size: 18 }) }) }), _jsxs("div", { className: "flex flex-col items-center flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center gap-4", children: [_jsx(Tooltip, { content: "Aleatorio", position: "top", children: _jsx(Button, { variant: "ghost", size: "sm", className: shuffle ? 'text-primary-400' : '', onClick: toggleShuffle, "aria-label": "Aleatorio", "aria-pressed": shuffle, children: _jsx(Shuffle, { size: 18 }) }) }), _jsx(Tooltip, { content: "Anterior", position: "top", children: _jsx(Button, { variant: "ghost", size: "md", onClick: previous, "aria-label": "Canci\u00F3n anterior", children: _jsx(SkipBack, { size: 24 }) }) }), _jsx(Tooltip, { content: state === 'playing' ? 'Pausar' : 'Reproducir', position: "top", children: _jsx(Button, { variant: "primary", size: "lg", className: "w-12 h-12", onClick: togglePlay, "aria-label": state === 'playing' ? 'Pausar' : 'Reproducir', children: state === 'playing' ? _jsx(Pause, { size: 24 }) : _jsx(Play, { size: 24 }) }) }), _jsx(Tooltip, { content: "Siguiente", position: "top", children: _jsx(Button, { variant: "ghost", size: "md", onClick: next, "aria-label": "Canci\u00F3n siguiente", children: _jsx(SkipForward, { size: 24 }) }) }), _jsx(Tooltip, { content: `Repetir: ${repeat === 'off' ? 'Desactivado' : repeat === 'all' ? 'Todo' : 'Uno'}`, position: "top", children: _jsx(Button, { variant: "ghost", size: "sm", className: repeat !== 'off' ? 'text-primary-400' : '', onClick: () => setRepeat(repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off'), "aria-label": `Repetir: ${repeat}`, "aria-pressed": repeat !== 'off', children: _jsx(Repeat, { size: 18 }) }) })] }), _jsxs("div", { className: "w-full max-w-md mx-4 mt-2", children: [_jsxs("div", { ref: progressRef, className: "progress relative h-1", onClick: handleProgressClick, role: "slider", "aria-label": "Progreso de reproducci\u00F3n", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(progress * 100), tabIndex: 0, onKeyDown: (e) => {
                                        if (e.key === 'ArrowLeft')
                                            seek((currentTime - 5));
                                        else if (e.key === 'ArrowRight')
                                            seek((currentTime + 5));
                                    }, children: [_jsx("div", { className: "progress-bar-buffered absolute top-0 left-0 h-full rounded-full", style: { width: '0%' } }), _jsx("div", { className: "progress-bar absolute top-0 left-0 h-full rounded-full bg-primary-400", style: { width: `${progress * 100}%` } }), _jsx("div", { className: "progress-handle absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary-400 opacity-0 group-hover:opacity-100 transition-opacity", style: { left: `${progress * 100}%` } })] }), _jsxs("div", { className: "flex justify-between text-xs text-tertiary font-mono mt-1", children: [_jsx("span", { children: formattedTime.current }), _jsx("span", { children: formattedTime.total })] })] })] }), _jsxs("div", { className: "flex items-center gap-3 min-w-0 flex-shrink-0", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Tooltip, { content: muted ? 'Activar sonido' : 'Silenciar', position: "top", children: _jsx(Button, { variant: "ghost", size: "sm", onClick: toggleMute, "aria-label": muted ? 'Activar sonido' : 'Silenciar', "aria-pressed": muted, children: muted ? _jsx(VolumeX, { size: 18 }) : _jsx(Volume2, { size: 18 }) }) }), _jsx("div", { className: "volume-slider hidden sm:block", style: { width: '80px' }, children: _jsx(Slider, { value: muted ? 0 : volume, onChange: handleVolumeChange, min: 0, max: 1, step: 0.05, "aria-label": "Volumen" }) })] }), _jsx(Tooltip, { content: "Cola de reproducci\u00F3n", position: "top", children: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": "Ver cola de reproducci\u00F3n", children: _jsx(ListMusic, { size: 18 }) }) }), _jsx(Tooltip, { content: "M\u00E1s opciones", position: "top", children: _jsx(Button, { variant: "ghost", size: "sm", "aria-label": "M\u00E1s opciones", children: _jsx(MoreHorizontal, { size: 18 }) }) })] })] }) }));
}
//# sourceMappingURL=PlayerBar.js.map