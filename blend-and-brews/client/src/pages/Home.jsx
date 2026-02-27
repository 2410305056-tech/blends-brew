import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { menuAPI, reviewAPI } from '../api';
import { useCart } from '../context/CartContext';
import { FiStar, FiArrowRight } from 'react-icons/fi';
import './Home.css';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };

export default function Home() {
    const [featured, setFeatured] = useState([]);
    const [reviews, setReviews] = useState([]);
    const { addItem } = useCart();

    useEffect(() => {
        menuAPI.getAll().then(r => setFeatured(r.data.filter(i => i.chefRecommended).slice(0, 4))).catch(() => { });
        reviewAPI.getAll().then(r => setReviews(r.data.slice(0, 4))).catch(() => { });
    }, []);

    return (
        <div className="home">
            {/* Hero */}
            <section className="hero">
                <div className="hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&h=900&fit=crop')" }} />
                <div className="hero-overlay" />
                <motion.div className="hero-content" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                    <div className="hero-badge">☕ EST. 2024</div>
                    <h1>BLEND & BREWS</h1>
                    <div className="hero-subtitle">Luxury Modern Café • Bangalore</div>
                    <p className="hero-desc">Where sophistication meets comfort. Premium beverages, gourmet cuisine, and refined elegance.</p>
                    <div className="hero-buttons">
                        <Link to="/menu" className="btn btn-gold">EXPLORE MENU</Link>
                        <Link to="/about" className="btn btn-outline">OUR STORY</Link>
                    </div>
                </motion.div>
            </section>

            {/* Features */}
            <motion.section className="section" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="features-grid">
                    {[
                        { icon: '☕', title: 'Premium Coffee', desc: 'Single-origin beans from Ethiopia, Colombia & Brazil' },
                        { icon: '🍰', title: 'Gourmet Cuisine', desc: 'Fresh, chef-prepared dishes using the finest ingredients' },
                        { icon: '✨', title: 'Luxury Ambiance', desc: 'Award-winning designer interiors for sophistication' },
                    ].map((f, i) => (
                        <div key={i} className="glass-card feature-card">
                            <span className="feature-icon">{f.icon}</span>
                            <h3>{f.title}</h3>
                            <p>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </motion.section>

            {/* Featured Menu */}
            {featured.length > 0 && (
                <motion.section className="section" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    <div className="section-header">
                        <div className="section-eyebrow">Chef's Selection</div>
                        <h2 className="section-title">Featured Items</h2>
                        <div className="gold-divider" />
                    </div>
                    <div className="featured-grid">
                        {featured.map(item => (
                            <div key={item._id} className="glass-card menu-card">
                                <div className="menu-card-img">
                                    <img src={item.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&fit=crop'} alt={item.name} loading="lazy" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&fit=crop'; }} />
                                    {item.chefRecommended && <span className="chef-badge">⭐ Chef's Pick</span>}
                                </div>
                                <div className="menu-card-body">
                                    <h3>{item.name}</h3>
                                    <p>{item.description}</p>
                                    <div className="menu-card-footer">
                                        <span className="menu-price">₹{item.price}</span>
                                        <button className="btn btn-gold btn-sm" onClick={() => addItem(item)}>ADD</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <Link to="/menu" className="btn btn-outline">VIEW FULL MENU <FiArrowRight /></Link>
                    </div>
                </motion.section>
            )}

            {/* Reviews */}
            {reviews.length > 0 && (
                <motion.section className="section section-alt" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    <div className="section-header">
                        <div className="section-eyebrow">Testimonials</div>
                        <h2 className="section-title">What Our Guests Say</h2>
                        <div className="gold-divider" />
                    </div>
                    <div className="reviews-grid">
                        {reviews.map((r, i) => (
                            <div key={i} className="glass-card review-card">
                                <div className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                                <p>{r.comment}</p>
                                <div className="review-author">— {r.user?.name || 'Guest'}</div>
                            </div>
                        ))}
                    </div>
                </motion.section>
            )}

            {/* CTA */}
            <section className="cta-section" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&fit=crop')" }}>
                <div className="cta-overlay" />
                <motion.div className="cta-content" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    <h2>Visit Us Today</h2>
                    <p>"Every cup tells a story. Let us write yours."</p>
                    <Link to="/contact" className="btn btn-gold">MAKE A RESERVATION</Link>
                </motion.div>
            </section>
        </div>
    );
}
