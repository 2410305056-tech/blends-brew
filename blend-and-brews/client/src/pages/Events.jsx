import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiMusic } from 'react-icons/fi';

const events = [
    { title: 'Jazz Night', date: 'Every Friday', time: '7 PM – 10 PM', desc: 'Live jazz trio performing classics and originals while you enjoy your evening espresso.', icon: <FiMusic /> },
    { title: 'Latte Art Workshop', date: 'March 15, 2026', time: '3 PM – 5 PM', desc: 'Learn the art of creating beautiful latte designs with our master barista.', icon: <FiCalendar /> },
    { title: 'Wine & Coffee Pairing', date: 'March 22, 2026', time: '6 PM – 9 PM', desc: 'An exclusive evening exploring the complementary flavors of fine wine and specialty coffee.', icon: <FiClock /> },
    { title: 'Open Mic Night', date: 'Last Saturday of Month', time: '7 PM – 10 PM', desc: 'Share your talent! Poetry, music, comedy — the stage is yours.', icon: <FiMusic /> },
    { title: 'Sunday Brunch Special', date: 'Every Sunday', time: '10 AM – 2 PM', desc: 'Unlimited brunch buffet with live cooking stations and bottomless mimosas.', icon: <FiCalendar /> },
];

export default function Events() {
    return (
        <div>
            <section className="menu-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&fit=crop')" }}>
                <div className="hero-overlay" />
                <div className="menu-hero-content">
                    <div className="section-eyebrow">Events</div>
                    <h1>Live Music & More</h1>
                </div>
            </section>

            <section className="section">
                <div className="section-header">
                    <h2 className="section-title">Upcoming Events</h2>
                    <p className="section-subtitle">Join us for unforgettable experiences at Blend & Brews</p>
                    <div className="gold-divider" />
                </div>

                <div style={{ display: 'grid', gap: '1.5rem', maxWidth: 800, margin: '0 auto' }}>
                    {events.map((e, i) => (
                        <motion.div key={i} className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
                            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'var(--gold-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem', flexShrink: 0 }}>
                                {e.icon}
                            </div>
                            <div>
                                <h3 style={{ marginBottom: '0.3rem' }}>{e.title}</h3>
                                <div style={{ fontSize: '0.8rem', color: 'var(--gold)', marginBottom: '0.5rem' }}>{e.date} · {e.time}</div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{e.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
