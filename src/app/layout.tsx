"use client";

import { Inter, Crimson_Pro } from 'next/font/google';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });
const crimsonPro = Crimson_Pro({ subsets: ['latin'], variable: '--font-heading' });

export default function RootLayout({ children }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <html lang="en" className={`${inter.variable} ${crimsonPro.variable}`}>
      <body style={{ fontFamily: 'var(--font-body)', color: '#2F1B14' }}>
        <nav className={cn("nav", scrolled && "nav-scrolled")}>
          <div className="nav-inner">
            <div className="nav-logo" style={{ fontFamily: 'var(--font-heading)', color: '#D73502', fontWeight: 700 }}>Fuego</div>
            <div className="nav-links">
              <a href="#menu" onClick={closeMenu}>Menu</a>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#atmosphere" onClick={closeMenu}>Atmosphere</a>
              <a href="#location" onClick={closeMenu}>Location</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>
            <button 
              className={cn("hamburger", menuOpen && "active")}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
          <div className={cn("mobile-nav-overlay", menuOpen && "open")}>
            <div className="mobile-nav-links">
              <a href="#menu" onClick={closeMenu}>Menu</a>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#atmosphere" onClick={closeMenu}>Atmosphere</a>
              <a href="#location" onClick={closeMenu}>Location</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="footer" style={{ backgroundColor: '#2F1B14', color: '#FFF8DC' }}>
          <div className="footer-inner">
            <div className="footer-top">
              <div className="footer-brand">
                <h3 style={{ fontFamily: 'var(--font-heading)', color: '#D73502', marginBottom: '16px' }}>Fuego</h3>
                <p style={{ color: '#F4A460' }}>Authentic Mexican cuisine that ignites your senses with traditional recipes and bold flavors.</p>
              </div>
              <div className="footer-col">
                <h4 style={{ color: '#FFD700', marginBottom: '16px' }}>Hours</h4>
                <p>Monday - Thursday: 11am - 10pm</p>
                <p>Friday - Saturday: 11am - 11pm</p>
                <p>Sunday: 12pm - 9pm</p>
              </div>
              <div className="footer-col">
                <h4 style={{ color: '#FFD700', marginBottom: '16px' }}>Contact</h4>
                <p>123 Flame Street</p>
                <p>Spice City, SC 12345</p>
                <p>(555) 123-FIRE</p>
                <p>hello@fuegorestaurant.com</p>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} Fuego Restaurant. All rights reserved.</p>
              <div className="footer-socials">
                <a href="#" style={{ color: '#F4A460' }}>Facebook</a>
                <a href="#" style={{ color: '#F4A460' }}>Instagram</a>
                <a href="#" style={{ color: '#F4A460' }}>Twitter</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}