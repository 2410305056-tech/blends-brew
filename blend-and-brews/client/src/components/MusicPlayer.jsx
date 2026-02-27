import { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import { FiMusic, FiPlay, FiPause, FiSkipForward, FiSkipBack, FiX } from 'react-icons/fi';
import './MusicPlayer.css';

export default function MusicPlayer() {
    const { playlist, currentTrack, playing, togglePlay, next, prev } = useMusic();
    const [open, setOpen] = useState(false);

    return (
        <div className="music-player-wrap">
            <button className={`music-fab ${playing ? 'playing' : ''}`} onClick={() => setOpen(!open)} aria-label="Music">
                <FiMusic size={22} />
                {playing && <span className="music-pulse" />}
            </button>

            {open && (
                <div className="music-panel">
                    <div className="music-panel-header">
                        <div className="music-vinyl-wrap">
                            <div className={`music-vinyl ${playing ? 'spinning' : ''}`}>
                                <div className="vinyl-center">B&B</div>
                            </div>
                        </div>
                        <div className="music-info">
                            <div className="music-brand">BLEND & BREWS</div>
                            <div className="music-track">{playlist[currentTrack].title}</div>
                            <div className="music-artist">{playlist[currentTrack].artist}</div>
                        </div>
                        <button className="music-close" onClick={() => setOpen(false)}><FiX size={16} /></button>
                    </div>

                    <div className="music-controls">
                        <button onClick={prev}><FiSkipBack size={18} /></button>
                        <button className="music-play-btn" onClick={togglePlay}>
                            {playing ? <FiPause size={22} /> : <FiPlay size={22} />}
                        </button>
                        <button onClick={next}><FiSkipForward size={18} /></button>
                    </div>

                    <div className="music-playlist">
                        {playlist.map((t, i) => (
                            <div key={i} className={`music-song ${i === currentTrack && playing ? 'active' : ''}`} onClick={() => { const { play } = useMusic; }}>
                                <span className="song-num">{i + 1}</span>
                                <span className="song-title">{t.title}</span>
                                {i === currentTrack && playing && (
                                    <span className="song-eq"><span /><span /><span /></span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
