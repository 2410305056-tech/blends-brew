import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MusicPlayer from '../components/MusicPlayer';
import Chatbot from '../components/Chatbot';
import CartPanel from '../components/CartPanel';
import WhatsAppFAB from '../components/WhatsAppFAB';

export default function MainLayout() {
    return (
        <>
            <Navbar />
            <main className="main-content">
                <Outlet />
            </main>
            <Footer />
            {/* Persistent global components — never unmount */}
            <MusicPlayer />
            <Chatbot />
            <CartPanel />
            <WhatsAppFAB />
        </>
    );
}
