"use client";

import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-heading' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Menu', href: '#menu-showcase' },
    { label: 'Experience', href: '#feature-highlight' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Story', href: '#story' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <html lang="en" className={cn(cormorant.variable, jakarta.variable)}>
      <head>
        <style>
          {`
            :root {
              --color-primary: #B85450;
              --color-secondary: #2D2D2D;
              --color-accent: #D4A574;
              --color-bg: #1A1612;
              --color-text: #F5F3F0;
              --color-surface: #2A251F;
              --color-muted: rgba(245, 243, 240, 0.6);
            }
            
            @keyframes flame-pulse {
              0%, 100% { opacity: 0.6; }
              50% { opacity: 1; }
            }
            
            .flame-gradient {
              background: linear-gradient(45deg, #B85450, #D4A574, #B85450);
              background-size: 200% 200%;
              animation: flame-pulse 3s ease-in-out infinite;
            }
            
            .paper-texture {
              background-image: 
                radial-gradient(circle at 20% 50%, rgba(212, 165, 116, 0.1) 1px, transparent 1px),
                radial-gradient(circle at 80% 50%, rgba(212, 165, 116, 0.1) 1px, transparent 1px);
              background-size: 30px 30px;
            }
          `}
        </style>
      </head>
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] font-[var(--font-body)]">
        {/* Navigation */}
        <nav 
          className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
            scrolled 
              ? "bg-[var(--color-bg)]/95 backdrop-blur-lg border-b border-[var(--color-surface)]" 
              : "bg-transparent"
          )}
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
            <a href="/" className="text-2xl font-bold font-[var(--font-heading)] text-[var(--color-accent)]">
              Fuego
            </a>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  className="text-sm font-medium hover:text-[var(--color-accent)] transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
              <a 
                href="#booking-cta" 
                className="px-6 py-2 bg-[var(--color-primary)] text-white rounded-full text-sm font-medium hover:bg-[var(--color-primary)]/90 transition-colors"
              >
                Reserve
              </a>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden flex flex-col gap-1.5 w-6 h-6"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className={cn(
                "w-full h-0.5 bg-current transition-all duration-300",
                mobileMenuOpen ? "rotate-45 translate-y-2" : ""
              )} />
              <span className={cn(
                "w-full h-0.5 bg-current transition-all duration-300",
                mobileMenuOpen ? "opacity-0" : ""
              )} />
              <span className={cn(
                "w-full h-0.5 bg-current transition-all duration-300",
                mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              )} />
            </button>
          </div>
          
          {/* Mobile Menu */}
          <div className={cn(
            "md:hidden bg-[var(--color-bg)] border-b border-[var(--color-surface)] transition-all duration-300",
            mobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
          )}>
            <div className="px-6 py-4 space-y-4">
              {navLinks.map(link => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  className="block text-sm font-medium hover:text-[var(--color-accent)] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a 
                href="#booking-cta" 
                className="inline-block px-6 py-2 bg-[var(--color-primary)] text-white rounded-full text-sm font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Reserve
              </a>
            </div>
          </div>
        </nav>

        <main>
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[var(--color-secondary)] text-[var(--color-text)] pt-16 pb-8 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold font-[var(--font-heading)] mb-4 text-[var(--color-accent)]">Fuego</h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                Artisanal Mexican cuisine meets Scottsdale sophistication. Where handmade tortillas, tableside theater, and premium tequila create unforgettable dining experiences.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-[var(--color-accent)]">Navigation</h4>
              <ul className="space-y-2">
                <li><a href="#menu-showcase" className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">Menu</a></li>
                <li><a href="#feature-highlight" className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">Experience</a></li>
                <li><a href="#gallery" className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#story" className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">Our Story</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-[var(--color-accent)]">Contact</h4>
              <ul className="space-y-2 text-sm text-[var(--color-muted)]">
                <li>Scottsdale, Arizona</li>
                <li>Tuesday-Sunday: 11AM-10PM</li>
                <li>Closed Mondays</li>
                <li className="pt-2">
                  <a href="#booking-cta" className="text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors">
                    Make Reservation
                  </a>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-[var(--color-accent)]">Experience</h4>
              <ul className="space-y-2 text-sm text-[var(--color-muted)]">
                <li>Handmade Tortillas</li>
                <li>Tableside Guacamole</li>
                <li>Premium Tequila Bar</li>
                <li>Private Dining Available</li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-6xl mx-auto pt-8 border-t border-[var(--color-surface)] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[var(--color-muted)]">
              © 2024 Fuego Mexican Restaurant. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}