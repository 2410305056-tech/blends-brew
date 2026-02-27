import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

export default function Contact() {
    return (
        <div>
            <section className="menu-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1600&fit=crop')" }}>
                <div className="hero-overlay" />
                <div className="menu-hero-content">
                    <div className="section-eyebrow">Contact</div>
                    <h1>Get In Touch</h1>
                </div>
            </section>

            <section className="section">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    {[
                        { icon: <FiPhone />, title: 'Phone', info: '+91 9050426493' },
                        { icon: <FiMail />, title: 'Email', info: 'hello@blendandbrews.com' },
                        { icon: <FiMapPin />, title: 'Location', info: 'Premium District, Bangalore' },
                        { icon: <FiClock />, title: 'Hours', info: 'Mon–Sun: 7 AM – 11 PM' },
                    ].map((c, i) => (
                        <motion.div key={i} className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <div style={{ fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '0.8rem' }}>{c.icon}</div>
                            <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: '0.5rem' }}>{c.title}</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{c.info}</p>
                        </motion.div>
                    ))}
                </div>

                <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: '3rem' }}>
                    <iframe title="Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.84916296526!2d77.49085452890824!3d12.953847696498498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1709000000000!5m2!1sen!2sin"
                        width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" />
                </div>

                <motion.div className="glass-card" style={{ maxWidth: 600, margin: '0 auto', padding: '2.5rem' }}
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Make a Reservation</h2>
                    <form onSubmit={e => { e.preventDefault(); alert('Reservation confirmed!'); }} style={{ display: 'grid', gap: '1rem' }}>
                        <input placeholder="Full Name" required style={inputStyle} />
                        <input type="email" placeholder="Email" required style={inputStyle} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <input type="date" required style={inputStyle} />
                            <input type="time" required style={inputStyle} />
                        </div>
                        <input type="number" placeholder="Guests" min="1" max="20" required style={inputStyle} />
                        <button type="submit" className="btn btn-gold" style={{ justifyContent: 'center' }}>CONFIRM RESERVATION</button>
                    </form>
                </motion.div>
            </section>
        </div>
    );
}

const inputStyle = {
    padding: '0.8rem 1rem',
    border: '1px solid var(--border)',
    borderRadius: 12,
    background: 'transparent',
    color: 'var(--text-primary)',
    fontSize: '0.9rem',
    outline: 'none',
};
