import { motion } from 'framer-motion';

export default function About() {
    return (
        <div>
            <section className="menu-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=1600&fit=crop')" }}>
                <div className="hero-overlay" />
                <div className="menu-hero-content">
                    <div className="section-eyebrow">Our Story</div>
                    <h1>A Legacy of Premium Coffee</h1>
                </div>
            </section>

            <section className="section">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                        Born from a passion for exceptional coffee and world-class hospitality, Blend & Brews is Bangalore's
                        destination for those who demand more from every moment. We believe every visit should be a memorable
                        experience — a moment of luxury woven into your day.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
                    {[
                        { icon: '🌿', title: 'Premium Quality', desc: 'Only the finest ethically sourced beans and ingredients from around the world' },
                        { icon: '🎨', title: 'Artistic Excellence', desc: 'Every drink crafted with precision, passion, and artistry by our master baristas' },
                        { icon: '✨', title: 'Sophisticated Ambiance', desc: 'Award-winning designer interiors for relaxation and refined elegance' },
                        { icon: '💛', title: 'Exceptional Service', desc: 'Warm, professional, and attentive hospitality that exceeds expectations' },
                    ].map((p, i) => (
                        <motion.div key={i} className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{p.icon}</div>
                            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{p.title}</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{p.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
