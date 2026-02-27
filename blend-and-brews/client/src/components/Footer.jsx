import { Link } from 'react-router-dom';
import { useState } from 'react';
import { newsletterAPI } from '../api';
import toast from 'react-hot-toast';
import { FiInstagram, FiTwitter, FiFacebook, FiMail } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
    const [email, setEmail] = useState('');

    const handleSubscribe = async (e) => {
        e.preventDefault();
        try {
            await newsletterAPI.subscribe(email);
            toast.success('Subscribed successfully!');
            setEmail('');
        } catch {
            toast.error('Failed to subscribe');
        }
    };

    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-grid">
                    <div className="footer-col">
                        <div className="footer-brand">
                            <span className="footer-logo-icon">☕</span>
                            <h3>BLEND & BREWS</h3>
                        </div>
                        <p className="footer-tagline">"Experience Coffee Culture Elevated to Luxury"</p>
                        <div className="footer-socials">
                            <a href="#" aria-label="Instagram"><FiInstagram /></a>
                            <a href="#" aria-label="Twitter"><FiTwitter /></a>
                            <a href="#" aria-label="Facebook"><FiFacebook /></a>
                            <a href="#" aria-label="Email"><FiMail /></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <Link to="/">Home</Link>
                        <Link to="/menu">Menu</Link>
                        <Link to="/gallery">Gallery</Link>
                        <Link to="/events">Events</Link>
                        <Link to="/about">About</Link>
                        <Link to="/contact">Contact</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Visit Us</h4>
                        <p>📍 Premium Location, Bangalore</p>
                        <p>📞 +91 9050426493</p>
                        <p>📧 hello@blendandbrews.com</p>
                        <p>🕐 Mon–Sun: 7 AM – 11 PM</p>
                    </div>

                    <div className="footer-col">
                        <h4>Newsletter</h4>
                        <p>Get updates on new blends and exclusive offers.</p>
                        <form className="footer-newsletter" onSubmit={handleSubscribe}>
                            <input type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} required />
                            <button type="submit">→</button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 Blend & Brews Bangalore. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}
