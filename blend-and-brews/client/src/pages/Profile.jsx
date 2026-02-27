import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderAPI, favoriteAPI } from '../api';
import { Navigate } from 'react-router-dom';
import { FiHeart, FiPackage, FiStar } from 'react-icons/fi';

export default function Profile() {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [tab, setTab] = useState('orders');

    useEffect(() => {
        if (user) {
            orderAPI.getMine().then(r => setOrders(r.data)).catch(() => { });
            favoriteAPI.getMine().then(r => setFavorites(r.data)).catch(() => { });
        }
    }, [user]);

    if (!user) return <Navigate to="/login" />;

    return (
        <div className="section" style={{ maxWidth: 800 }}>
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2>{user.name}</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{user.email}</p>
                </div>
                <div className="glass-card" style={{ padding: '1rem 1.5rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--gold)' }}>{user.loyaltyPoints || 0}</div>
                    <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1.5, color: 'var(--text-secondary)' }}>Loyalty Points</div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {[{ key: 'orders', icon: <FiPackage />, label: 'Orders' }, { key: 'favorites', icon: <FiHeart />, label: 'Favorites' }].map(t => (
                    <button key={t.key} className={`pill ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
                        {t.icon} {t.label}
                    </button>
                ))}
            </div>

            {tab === 'orders' && (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {orders.length === 0 ? <p style={{ color: 'var(--text-secondary)' }}>No orders yet</p> :
                        orders.map(o => (
                            <div key={o._id} className="glass-card" style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(o.createdAt).toLocaleDateString()}</span>
                                    <span className="tag" style={{ background: o.status === 'delivered' ? '#2ecc71' : 'var(--gold)', color: '#fff' }}>{o.status}</span>
                                </div>
                                <div style={{ fontSize: '0.85rem' }}>{o.items.map(i => `${i.name} x${i.quantity}`).join(', ')}</div>
                                <div style={{ marginTop: '0.5rem', fontWeight: 700, color: 'var(--gold)' }}>₹{o.total}</div>
                            </div>
                        ))
                    }
                </div>
            )}

            {tab === 'favorites' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                    {favorites.length === 0 ? <p style={{ color: 'var(--text-secondary)' }}>No favorites yet</p> :
                        favorites.map(f => (
                            <div key={f._id} className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                                <img src={f.image} alt={f.name} style={{ width: '100%', height: 120, objectFit: 'cover' }} />
                                <div style={{ padding: '0.8rem' }}>
                                    <h3 style={{ fontSize: '0.9rem' }}>{f.name}</h3>
                                    <span style={{ color: 'var(--gold)', fontWeight: 600 }}>₹{f.price}</span>
                                </div>
                            </div>
                        ))
                    }
                </div>
            )}
        </div>
    );
}
