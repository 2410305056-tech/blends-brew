import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const images = [
    { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop', caption: 'Elegant Ambiance' },
    { src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&h=600&fit=crop', caption: 'Artisan Coffee' },
    { src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&h=600&fit=crop', caption: 'Interiors' },
    { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop', caption: 'Gourmet' },
    { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop', caption: 'Dining' },
    { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop', caption: 'Coffee Art' },
    { src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&h=600&fit=crop', caption: 'Cafe Street' },
    { src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop', caption: 'Morning Brew' },
    { src: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800&h=600&fit=crop', caption: 'Latte Art' },
];

export default function Gallery() {
    const [lightbox, setLightbox] = useState(null);

    return (
        <div>
            <section className="menu-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1600&fit=crop')" }}>
                <div className="hero-overlay" />
                <div className="menu-hero-content">
                    <div className="section-eyebrow">Gallery</div>
                    <h1>A Visual Journey</h1>
                </div>
            </section>

            <section className="section">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                    {images.map((img, i) => (
                        <motion.div key={i} className="glass-card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
                            whileHover={{ y: -4 }} onClick={() => setLightbox(i)}>
                            <img src={img.src} alt={img.caption} loading="lazy" style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                            <div style={{ padding: '0.8rem 1rem', fontSize: '0.85rem', fontWeight: 500 }}>{img.caption}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {lightbox !== null && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    onClick={() => setLightbox(null)}>
                    <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                        <FiX size={30} />
                    </button>
                    <img src={images[lightbox].src.replace('w=800', 'w=1400')} alt="" style={{ maxWidth: '90vw', maxHeight: '85vh', borderRadius: 12 }} />
                </div>
            )}
        </div>
    );
}
