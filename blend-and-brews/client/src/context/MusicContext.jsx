import { createContext, useContext, useRef, useState, useEffect } from 'react';

const MusicContext = createContext();

const PLAYLIST = [
    { id: 'lGO21pNVLK8', title: 'Café Vibes', artist: 'Lounge' },
    { id: 'BJM-Gs0taqA', title: 'Lounge Mix', artist: 'Chill' },
    { id: 'UdyT0PIfGFQ', title: 'Chill Groove', artist: 'Ambient' },
    { id: '1qDIIrnnyCU', title: 'Smooth Jazz', artist: 'Jazz' },
];

export function MusicProvider({ children }) {
    const iframeRef = useRef(null);
    const [currentTrack, setCurrentTrack] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [loaded, setLoaded] = useState(false);

    const play = (index) => {
        const idx = index ?? currentTrack;
        setCurrentTrack(idx);
        if (iframeRef.current) {
            iframeRef.current.src = `https://www.youtube.com/embed/${PLAYLIST[idx].id}?autoplay=1&loop=1&playlist=${PLAYLIST[idx].id}`;
        }
        setPlaying(true);
        setLoaded(true);
    };

    const pause = () => {
        if (iframeRef.current) iframeRef.current.src = '';
        setPlaying(false);
        setLoaded(false);
    };

    const togglePlay = () => playing ? pause() : play();
    const next = () => play((currentTrack + 1) % PLAYLIST.length);
    const prev = () => play((currentTrack - 1 + PLAYLIST.length) % PLAYLIST.length);

    return (
        <MusicContext.Provider value={{ playlist: PLAYLIST, currentTrack, playing, loaded, play, pause, togglePlay, next, prev, iframeRef }}>
            {children}
            {/* Hidden iframe — persists across all pages */}
            <iframe
                ref={iframeRef}
                title="Music Player"
                style={{ position: 'fixed', top: -9999, left: -9999, width: 1, height: 1 }}
                allow="autoplay; encrypted-media"
            />
        </MusicContext.Provider>
    );
}

export const useMusic = () => useContext(MusicContext);
