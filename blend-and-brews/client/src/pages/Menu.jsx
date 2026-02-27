import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { menuAPI } from '../api';
import { useCart } from '../context/CartContext';
import './Menu.css';

const categories = [
    { key: '', label: 'All', icon: '🍽️' },
    { key: 'coffee', label: 'Coffee', icon: '☕' },
    { key: 'food', label: 'Food', icon: '🥗' },
    { key: 'pastry', label: 'Pastries', icon: '🍰' },
    { key: 'beverage', label: 'Beverages', icon: '🥤' },
];

export default function Menu() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('');
    const [search, setSearch] = useState('');
    const { addItem } = useCart();

    useEffect(() => {
        setLoading(true);
        menuAPI.getAll({ category: category || undefined, search: search || undefined })
            .then(r => setItems(r.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [category, search]);

    return (
        <div className="menu-page">
            <section className="menu-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&fit=crop')" }}>
                <div className="hero-overlay" />
                <div className="menu-hero-content">
                    <div className="section-eyebrow">Our Menu</div>
                    <h1>Carefully Curated for Perfection</h1>
                </div>
            </section>

            <section className="section">
                <div className="menu-filters">
                    <div className="category-pills">
                        {categories.map(c => (
                            <button key={c.key} className={`pill ${category === c.key ? 'active' : ''}`} onClick={() => setCategory(c.key)}>
                                <span>{c.icon}</span> {c.label}
                            </button>
                        ))}
                    </div>
                    <input className="menu-search" type="text" placeholder="Search menu..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>

                {loading ? (
                    <div className="menu-grid">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="glass-card menu-card">
                                <div className="skeleton" style={{ height: 200 }} />
                                <div style={{ padding: '1rem' }}>
                                    <div className="skeleton" style={{ height: 20, width: '70%', marginBottom: 8 }} />
                                    <div className="skeleton" style={{ height: 14, width: '100%' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <motion.div className="menu-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                        {items.map(item => (
                            <motion.div key={item._id} className="glass-card menu-card" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300 }}>
                                <div className="menu-card-img">
                                    <img src={item.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&fit=crop'} alt={item.name} loading="lazy" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&fit=crop'; }} />
                                    {item.chefRecommended && <span className="chef-badge">⭐ Chef's Pick</span>}
                                </div>
                                <div className="menu-card-body">
                                    <h3>{item.name}</h3>
                                    <p>{item.description}</p>
                                    <div className="menu-card-tags">
                                        {item.tags?.map(t => <span key={t} className="tag">{t}</span>)}
                                    </div>
                                    <div className="menu-card-footer">
                                        <span className="menu-price">₹{item.price}</span>
                                        <button className="btn btn-gold btn-sm" onClick={() => addItem(item)}>ADD TO CART</button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {!loading && items.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                        <p>No items found. Try a different filter!</p>
                    </div>
                )}
            </section>
        </div>
    );
}
