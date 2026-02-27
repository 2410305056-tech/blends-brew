import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { menuAPI, orderAPI, couponAPI } from '../../api';
import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit, FiTrash2, FiPackage, FiTag, FiBarChart2 } from 'react-icons/fi';

export default function AdminDashboard() {
    const { user, isAdmin } = useAuth();
    const [tab, setTab] = useState('analytics');
    const [analytics, setAnalytics] = useState(null);
    const [menuItems, setMenuItems] = useState([]);
    const [orders, setOrders] = useState([]);
    const [coupons, setCoupons] = useState([]);

    useEffect(() => {
        if (isAdmin) {
            orderAPI.getAnalytics().then(r => setAnalytics(r.data)).catch(() => { });
            menuAPI.getAll().then(r => setMenuItems(r.data)).catch(() => { });
            orderAPI.getAll().then(r => setOrders(r.data)).catch(() => { });
            couponAPI.getAll().then(r => setCoupons(r.data)).catch(() => { });
        }
    }, [isAdmin]);

    if (!user || !isAdmin) return <Navigate to="/login" />;

    const deleteItem = async (id) => {
        if (!confirm('Delete this item?')) return;
        try {
            await menuAPI.remove(id);
            setMenuItems(prev => prev.filter(i => i._id !== id));
            toast.success('Item deleted');
        } catch { toast.error('Failed to delete'); }
    };

    const updateOrderStatus = async (id, status) => {
        try {
            await orderAPI.updateStatus(id, status);
            setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
            toast.success('Order updated');
        } catch { toast.error('Failed to update'); }
    };

    const tabs = [
        { key: 'analytics', icon: <FiBarChart2 />, label: 'Analytics' },
        { key: 'menu', icon: <FiPlus />, label: 'Menu' },
        { key: 'orders', icon: <FiPackage />, label: 'Orders' },
        { key: 'coupons', icon: <FiTag />, label: 'Coupons' },
    ];

    return (
        <div className="section">
            <h2 style={{ marginBottom: '1.5rem' }}>Admin Dashboard</h2>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {tabs.map(t => (
                    <button key={t.key} className={`pill ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
                        {t.icon} {t.label}
                    </button>
                ))}
            </div>

            {tab === 'analytics' && analytics && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--gold)' }}>{analytics.dailyOrders}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1 }}>Today's Orders</div>
                    </div>
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--gold)' }}>₹{analytics.totalRevenue}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1 }}>Total Revenue</div>
                    </div>
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--gold)' }}>{menuItems.length}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1 }}>Menu Items</div>
                    </div>
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--gold)' }}>{coupons.length}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1 }}>Coupons</div>
                    </div>
                    {analytics.popularItems?.length > 0 && (
                        <div className="glass-card" style={{ padding: '2rem', gridColumn: 'span 2' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Popular Items</h3>
                            {analytics.popularItems.map((p, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
                                    <span>{p._id}</span>
                                    <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{p.count} sold</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {tab === 'menu' && (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                <th style={thStyle}>Image</th>
                                <th style={thStyle}>Name</th>
                                <th style={thStyle}>Category</th>
                                <th style={thStyle}>Price</th>
                                <th style={thStyle}>Chef Pick</th>
                                <th style={thStyle}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {menuItems.map(item => (
                                <tr key={item._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={tdStyle}><img src={item.image} alt="" style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover' }} /></td>
                                    <td style={tdStyle}>{item.name}</td>
                                    <td style={tdStyle}><span className="tag">{item.category}</span></td>
                                    <td style={tdStyle}>₹{item.price}</td>
                                    <td style={tdStyle}>{item.chefRecommended ? '⭐' : '—'}</td>
                                    <td style={tdStyle}>
                                        <button onClick={() => deleteItem(item._id)} style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer' }}><FiTrash2 /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {tab === 'orders' && (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {orders.map(o => (
                        <div key={o._id} className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span><strong>{o.user?.name}</strong> · {o.user?.email}</span>
                                <span>{new Date(o.createdAt).toLocaleString()}</span>
                            </div>
                            <div style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>{o.items.map(i => `${i.name} x${i.quantity}`).join(', ')}</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span style={{ fontWeight: 700, color: 'var(--gold)' }}>₹{o.total}</span>
                                <select value={o.status} onChange={e => updateOrderStatus(o._id, e.target.value)} style={{ padding: '0.4rem 0.8rem', borderRadius: 8, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-primary)', fontSize: '0.8rem' }}>
                                    {['pending', 'preparing', 'ready', 'delivered', 'cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {tab === 'coupons' && (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                <th style={thStyle}>Code</th>
                                <th style={thStyle}>Discount</th>
                                <th style={thStyle}>Uses</th>
                                <th style={thStyle}>Expires</th>
                                <th style={thStyle}>Wheel</th>
                                <th style={thStyle}>Active</th>
                            </tr>
                        </thead>
                        <tbody>
                            {coupons.map(c => (
                                <tr key={c._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={tdStyle}><code style={{ color: 'var(--gold)' }}>{c.code}</code></td>
                                    <td style={tdStyle}>{c.discount}%</td>
                                    <td style={tdStyle}>{c.currentUses}/{c.maxUses}</td>
                                    <td style={tdStyle}>{new Date(c.expiresAt).toLocaleDateString()}</td>
                                    <td style={tdStyle}>{c.createdByWheel ? '🎡' : '—'}</td>
                                    <td style={tdStyle}>
                                        <button onClick={async () => { await couponAPI.toggle(c._id); setCoupons(prev => prev.map(x => x._id === c._id ? { ...x, active: !x.active } : x)); }}
                                            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>
                                            {c.active ? '✅' : '❌'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

const thStyle = { textAlign: 'left', padding: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 1 };
const tdStyle = { padding: '0.8rem', verticalAlign: 'middle' };
