import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiSun, FiMoon, FiShoppingCart, FiMenu, FiX, FiUser } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar() {
    const { dark, toggle } = useTheme();
    const { user, isAdmin, logout } = useAuth();
    const { count, setOpen } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => setMenuOpen(false), [location]);

    const links = [
        { to: '/', label: 'Home' },
        { to: '/menu', label: 'Menu' },
        { to: '/gallery', label: 'Gallery' },
        { to: '/events', label: 'Events' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-inner">
                <Link to="/" className="nav-logo">
                    <span className="logo-icon">☕</span>
                    <span className="logo-text">BLEND & BREWS</span>
                </Link>

                <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                    {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>

                <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                    {links.map(l => (
                        <li key={l.to}>
                            <Link to={l.to} className={`nav-link ${location.pathname === l.to ? 'active' : ''}`}>{l.label}</Link>
                        </li>
                    ))}
                    {isAdmin && <li><Link to="/admin" className="nav-link nav-link-admin">Admin</Link></li>}
                </ul>

                <div className="nav-actions">
                    <button className="nav-icon-btn" onClick={toggle} aria-label="Toggle theme">
                        {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
                    </button>
                    <button className="nav-icon-btn cart-btn" onClick={() => setOpen(true)} aria-label="Cart">
                        <FiShoppingCart size={18} />
                        {count > 0 && <span className="cart-badge">{count}</span>}
                    </button>
                    {user ? (
                        <div className="nav-user-menu">
                            <Link to="/profile" className="nav-icon-btn"><FiUser size={18} /></Link>
                            <button className="nav-logout" onClick={logout}>Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" className="nav-login-btn">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
