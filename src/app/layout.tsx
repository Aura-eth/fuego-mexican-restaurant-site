"use client";

import { Playfair_Display, Crimson_Pro } from 'next/font/google';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import './globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' });
const crimson = Crimson_Pro({ subsets: ['latin'], variable: '--font-body' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <html lang="en" className={`${playfair.variable} ${crimson.variable}`}>
      <body>
        <nav className={cn("nav", scrolled && "nav-scrolled")}>
          <div className="nav-inner">
            <div className="nav-logo">
              Fuego
            </div>
            <div className="nav-links">
              <a href="#menu" onClick={closeMenu}>Menu</a>
              <a href="#experience" onClick={closeMenu}>Experience</a>
              <a href="#reservations" onClick={closeMenu}>Reservations</a>
              <a href="#location" onClick={closeMenu}>Location</a>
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
              <a href="#experience" onClick={closeMenu}>Experience</a>
              <a href="#reservations" onClick={closeMenu}>Reservations</a>
              <a href="#location" onClick={closeMenu}>Location</a>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-top">
              <div className="footer-brand">
                <h3>Fuego</h3>
                <p>Authentic Mexican cuisine that ignites your senses. Experience the passion, tradition, and bold flavors of México in every dish.</p>
              </div>
              <div className="footer-col">
                <h4>Visit Us</h4>
                <p>123 Cantina Street<br/>Downtown Arts District<br/>Los Angeles, CA 90012</p>
                <p>(555) 123-FUEGO</p>
              </div>
              <div className="footer-col">
                <h4>Hours</h4>
                <p>Mon-Thu: 5:00 PM - 10:00 PM<br/>Fri-Sat: 5:00 PM - 11:00 PM<br/>Sun: 4:00 PM - 9:00 PM</p>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} Fuego. All rights reserved.</p>
              <div className="footer-socials">
                <a href="#" aria-label="Instagram">IG</a>
                <a href="#" aria-label="Facebook">FB</a>
                <a href="#" aria-label="Twitter">TW</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}