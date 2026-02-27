import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { MusicProvider } from './context/MusicContext';
import { CartProvider } from './context/CartContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Events from './pages/Events';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import AdminDashboard from './pages/admin/Dashboard';
import { useState, useEffect } from 'react';

function CoffeeLoader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="coffee-loader">
      <div className="coffee-cup" />
      <div className="loader-text">BLEND & BREWS</div>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <AuthProvider>
        <MusicProvider>
          <CartProvider>
            {loading && <CoffeeLoader onDone={() => setLoading(false)} />}
            <BrowserRouter>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="menu" element={<Menu />} />
                  <Route path="gallery" element={<Gallery />} />
                  <Route path="events" element={<Events />} />
                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="login" element={<Login />} />
                  <Route path="signup" element={<Signup />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="admin/*" element={<AdminDashboard />} />
                </Route>
              </Routes>
            </BrowserRouter>
            <Toaster position="bottom-right" toastOptions={{
              style: { background: 'var(--card-bg)', color: 'var(--text-primary)', border: '1px solid var(--border)' },
            }} />
          </CartProvider>
        </MusicProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
