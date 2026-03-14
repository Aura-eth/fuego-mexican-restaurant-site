"use client";

import { FadeInUp } from '@/components/fade-in-up';
import { ShineBorder } from '@/components/shine-border';
import { AnimatedGrid } from '@/components/animated-grid';
import { cn } from '@/lib/utils';

export default function HomePage() {
  return (
    <>
      <style>{`
        .flame-gradient {
          background: linear-gradient(45deg, #D73502, #F4A460, #FFD700);
          background-size: 200% 200%;
          animation: flame-pulse 3s ease-in-out infinite;
        }
        @keyframes flame-pulse {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .tile-border {
          position: relative;
        }
        .tile-border::after {
          content: '';
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #D73502, #F4A460, #FFD700, #D73502);
          background-size: 200% 100%;
          animation: tile-shimmer 2s linear infinite;
        }
        @keyframes tile-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .adobe-texture {
          position: relative;
          background-attachment: fixed;
        }
        .adobe-texture::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 30%, rgba(215, 53, 2, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 70%, rgba(244, 164, 96, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }
        .hover-flame:hover {
          box-shadow: 0 8px 32px rgba(215, 53, 2, 0.3);
          transform: translateY(-2px);
          transition: all 0.3s ease;
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero">
        <div 
          className="hero-bg" 
          style={{ 
            backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(https://source.unsplash.com/1920x1080/?sizzling%20mexican%20fajitas%20flames%20cast%20iron%20skillet%20dramatic%20lighting)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="hero-content">
            <FadeInUp delay={0}>
              <div className="hero-subtitle" style={{ color: '#FFD700' }}>Authentic Mexican Fire</div>
            </FadeInUp>
            <FadeInUp delay={200}>
              <h1 className="hero-title" style={{ fontFamily: 'var(--font-heading)', color: '#FFF8DC' }}>
                Experience the bold flavors and vibrant spirit of Mexico
              </h1>
            </FadeInUp>
            <FadeInUp delay={400}>
              <p className="hero-desc" style={{ color: '#F4A460' }}>
                At Fuego, every dish ignites your senses with traditional recipes and fresh ingredients
              </p>
            </FadeInUp>
            <FadeInUp delay={600}>
              <div className="hero-buttons">
                <a href="#contact" className="btn-primary" style={{ backgroundColor: '#D73502', borderColor: '#D73502' }}>Reserve Your Table</a>
                <a href="#menu" className="btn-outline" style={{ borderColor: '#FFD700', color: '#FFD700' }}>View Menu</a>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar" style={{ backgroundColor: '#D73502', color: '#FFF8DC' }}>
        <div className="stats-inner">
          <FadeInUp delay={0}>
            <div className="stat-item">
              <div className="stat-number" style={{ color: '#FFD700' }}>25+</div>
              <div className="stat-label">Years of Tradition</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={200}>
            <div className="stat-item">
              <div className="stat-number" style={{ color: '#FFD700' }}>10K+</div>
              <div className="stat-label">Happy Guests</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={400}>
            <div className="stat-item">
              <div className="stat-number" style={{ color: '#FFD700' }}>50+</div>
              <div className="stat-label">Authentic Dishes</div>
            </div>
          </FadeInUp>
          <FadeInUp delay={600}>
            <div className="stat-item">
              <div className="stat-number" style={{ color: '#FFD700' }}>4.9</div>
              <div className="stat-label">Star Rating</div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Menu Preview */}
      <section id="menu" className="section" style={{ backgroundColor: '#FFF8DC' }}>
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header tile-border">
              <div className="section-label" style={{ color: '#D73502' }}>Our Specialties</div>
              <h2 className="section-title" style={{ fontFamily: 'var(--font-heading)', color: '#2F1B14' }}>Signature Dishes</h2>
              <p className="section-desc" style={{ color: '#2F1B14' }}>Handcrafted with authentic recipes passed down through generations</p>
            </div>
          </FadeInUp>
          <div className="services-grid">
            <FadeInUp delay={200}>
              <div className="service-card hover-flame" style={{ backgroundColor: '#FFF', borderTop: '4px solid #D73502' }}>
                <h3 style={{ color: '#2F1B14', fontFamily: 'var(--font-heading)' }}>Carne Asada</h3>
                <div className="price" style={{ color: '#D73502' }}>$24</div>
                <p style={{ color: '#2F1B14' }}>Perfectly grilled steak with our signature marinade, served with fresh tortillas and pico de gallo</p>
                <ul className="service-features">
                  <li>Grass-fed beef</li>
                  <li>House-made tortillas</li>
                  <li>Fresh guacamole</li>
                </ul>
              </div>
            </FadeInUp>
            <FadeInUp delay={400}>
              <div className="service-card hover-flame" style={{ backgroundColor: '#FFF', borderTop: '4px solid #F4A460' }}>
                <h3 style={{ color: '#2F1B14', fontFamily: 'var(--font-heading)' }}>Chile Rellenos</h3>
                <div className="price" style={{ color: '#D73502' }}>$19</div>
                <p style={{ color: '#2F1B14' }}>Roasted poblano peppers stuffed with Oaxaca cheese, topped with our special ranchero sauce</p>
                <ul className="service-features">
                  <li>Fire-roasted poblanos</li>
                  <li>Authentic Oaxaca cheese</li>
                  <li>House ranchero sauce</li>
                </ul>
              </div>
            </FadeInUp>
            <FadeInUp delay={600}>
              <div className="service-card hover-flame" style={{ backgroundColor: '#FFF', borderTop: '4px solid #FFD700' }}>
                <h3 style={{ color: '#2F1B14', fontFamily: 'var(--font-heading)' }}>Mole Poblano</h3>
                <div className="price" style={{ color: '#D73502' }}>$22</div>
                <p style={{ color: '#2F1B14' }}>Traditional chicken in our complex mole sauce with over 20 spices and chocolate</p>
                <ul className="service-features">
                  <li>20+ authentic spices</li>
                  <li>Mexican chocolate</li>
                  <li>Family recipe</li>
                </ul>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section section-alt adobe-texture" style={{ 
        backgroundColor: '#2F1B14', 
        color: '#FFF8DC',
        backgroundImage: 'linear-gradient(rgba(47, 27, 20, 0.9), rgba(47, 27, 20, 0.9)), url(https://source.unsplash.com/1920x1080/?authentic%20mexican%20restaurant%20interior%20warm%20lighting%20terracotta)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <AnimatedGrid 
          numSquares={30} 
          maxOpacity={0.1} 
          duration={3000} 
          color="#D73502" 
          className="absolute inset-0" 
        />
        <div className="section-inner relative z-10">
          <FadeInUp delay={0}>
            <div className="section-header tile-border">
              <div className="section-label" style={{ color: '#FFD700' }}>Our Story</div>
              <h2 className="section-title" style={{ fontFamily: 'var(--font-heading)', color: '#FFF8DC' }}>The Heart of Mexico</h2>
              <p className="section-desc" style={{ color: '#F4A460' }}>Every dish tells the story of Mexican culinary tradition</p>
            </div>
          </FadeInUp>
          <div className="experience-grid">
            <FadeInUp delay={200}>
              <div className="experience-step">
                <div className="experience-number flame-gradient">01</div>
                <h3 className="experience-title" style={{ color: '#FFD700', fontFamily: 'var(--font-heading)' }}>Traditional Recipes</h3>
                <p className="experience-desc" style={{ color: '#F4A460' }}>Time-honored recipes passed down through generations, preserving the authentic flavors of Mexico</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={400}>
              <div className="experience-step">
                <div className="experience-number flame-gradient">02</div>
                <h3 className="experience-title" style={{ color: '#FFD700', fontFamily: 'var(--font-heading)' }}>Fresh Ingredients</h3>
                <p className="experience-desc" style={{ color: '#F4A460' }}>We source the finest local ingredients and import authentic spices directly from Mexico</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={600}>
              <div className="experience-step">
                <div className="experience-number flame-gradient">03</div>
                <h3 className="experience-title" style={{ color: '#FFD700', fontFamily: 'var(--font-heading)' }}>Modern Touch</h3>
                <p className="experience-desc" style={{ color: '#F4A460' }}>Classic techniques meet contemporary presentation for an unforgettable dining experience</p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Atmosphere Section */}
      <section id="atmosphere" className="section" style={{ backgroundColor: '#FFF8DC' }}>
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header tile-border">
              <div className="section-label" style={{ color: '#D73502' }}>Experience</div>
              <h2 className="section-title" style={{ fontFamily: 'var(--font-heading)', color: '#2F1B14' }}>Vibrant Atmosphere</h2>
              <p className="section-desc" style={{ color: '#2F1B14' }}>Feel the warmth and passion of authentic Mexican hospitality</p>
            </div>
          </FadeInUp>
          <div className="testimonials-grid">
            <FadeInUp delay={200}>
              <div className="testimonial-card hover-flame" style={{ backgroundColor: '#FFF' }}>
                <div className="testimonial-stars" style={{ color: '#FFD700' }}>★★★★★</div>
                <blockquote className="testimonial-text" style={{ color: '#2F1B14' }}>"The moment you walk in, you're transported to Mexico. The flavors are incredible and the atmosphere is absolutely electric. This is authentic Mexican dining at its finest."</blockquote>
                <div className="testimonial-author" style={{ color: '#D73502' }}>Maria Rodriguez</div>
              </div>
            </FadeInUp>
            <FadeInUp delay={400}>
              <div className="testimonial-card hover-flame" style={{ backgroundColor: '#FFF' }}>
                <div className="testimonial-stars" style={{ color: '#FFD700' }}>★★★★★</div>
                <blockquote className="testimonial-text" style={{ color: '#2F1B14' }}>"Every dish is a masterpiece. The carne asada is perfection and the mole sauce is unlike anything I've ever tasted. The staff makes you feel like family."</blockquote>
                <div className="testimonial-author" style={{ color: '#D73502' }}>James Wilson</div>
              </div>
            </FadeInUp>
            <FadeInUp delay={600}>
              <div className="testimonial-card hover-flame" style={{ backgroundColor: '#FFF' }}>
                <div className="testimonial-stars" style={{ color: '#FFD700' }}>★★★★★</div>
                <blockquote className="testimonial-text" style={{ color: '#2F1B14' }}>"Fuego has become our go-to spot for special occasions. The food is consistently amazing and the vibrant decor creates such a festive atmosphere."</blockquote>
                <div className="testimonial-author" style={{ color: '#D73502' }}>Sofia Chen</div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="section section-alt adobe-texture" style={{ 
        backgroundColor: '#F4A460',
        backgroundImage: 'linear-gradient(rgba(244, 164, 96, 0.95), rgba(244, 164, 96, 0.95)), url(https://source.unsplash.com/1920x1080/?colorful%20mexican%20tile%20patterns%20traditional%20handmade%20ceramic)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header tile-border">
              <div className="section-label" style={{ color: '#2F1B14' }}>Visit Us</div>
              <h2 className="section-title" style={{ fontFamily: 'var(--font-heading)', color: '#2F1B14' }}>Find Your Fire</h2>
              <p className="section-desc" style={{ color: '#2F1B14' }}>Located in the heart of the city, ready to ignite your senses</p>
            </div>
          </FadeInUp>
          <div className="experience-grid">
            <FadeInUp delay={200}>
              <div className="experience-step">
                <div className="experience-number" style={{ backgroundColor: '#D73502', color: '#FFF8DC' }}>📍</div>
                <h3 className="experience-title" style={{ color: '#2F1B14', fontFamily: 'var(--font-heading)' }}>Prime Location</h3>
                <p className="experience-desc" style={{ color: '#2F1B14' }}>123 Flame Street, Spice City, SC 12345<br/>Easy parking and public transport access</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={400}>
              <div className="experience-step">
                <div className="experience-number" style={{ backgroundColor: '#D73502', color: '#FFF8DC' }}>🕐</div>
                <h3 className="experience-title" style={{ color: '#2F1B14', fontFamily: 'var(--font-heading)' }}>Open Daily</h3>
                <p className="experience-desc" style={{ color: '#2F1B14' }}>Mon-Thu: 11am-10pm<br/>Fri-Sat: 11am-11pm<br/>Sun: 12pm-9pm</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={600}>
              <div className="experience-step">
                <div className="experience-number" style={{ backgroundColor: '#D73502', color: '#FFF8DC' }}>🎉</div>
                <h3 className="experience-title" style={{ color: '#2F1B14', fontFamily: 'var(--font-heading)' }}>Private Events</h3>
                <p className="experience-desc" style={{ color: '#2F1B14' }}>Book our private dining room for celebrations, corporate events, and special occasions</p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section adobe-texture" style={{ backgroundColor: '#2F1B14' }}>
        <div className="section-inner">
          <FadeInUp delay={0}>
            <ShineBorder 
              color={['#D73502', '#F4A460', '#FFD700']} 
              borderWidth={3} 
              duration={2}
              className="p-8 text-center"
            >
              <h2 style={{ fontFamily: 'var(--font-heading)', color: '#FFF8DC', marginBottom: '16px', fontSize: '2.5rem' }}>
                Ready to Ignite Your Taste Buds?
              </h2>
              <p style={{ color: '#F4A460', marginBottom: '32px', fontSize: '1.2rem' }}>
                Experience the authentic flavors of Mexico. Reserve your table today and let the fire begin.
              </p>
              <div className="hero-buttons">
                <a href="#contact" className="btn-primary" style={{ backgroundColor: '#D73502', borderColor: '#D73502' }}>Make Reservation</a>
                <a href="tel:(555)123-3473" className="btn-outline" style={{ borderColor: '#FFD700', color: '#FFD700' }}>Call Now</a>
              </div>
            </ShineBorder>
          </FadeInUp>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section" style={{ backgroundColor: '#FFF8DC' }}>
        <div className="section-inner">
          <FadeInUp delay={0}>
            <div className="section-header tile-border">
              <div className="section-label" style={{ color: '#D73502' }}>Get In Touch</div>
              <h2 className="section-title" style={{ fontFamily: 'var(--font-heading)', color: '#2F1B14' }}>Contact Fuego</h2>
              <p className="section-desc" style={{ color: '#2F1B14' }}>Ready to experience authentic Mexican fire? Reach out to us</p>
            </div>
          </FadeInUp>
          <div className="contact-section">
            <FadeInUp delay={200}>
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-label" style={{ color: '#D73502' }}>Address</div>
                  <p style={{ color: '#2F1B14' }}>123 Flame Street<br/>Spice City, SC 12345</p>
                </div>
                <div className="contact-item">
                  <div className="contact-label" style={{ color: '#D73502' }}>Phone</div>
                  <a href="tel:(555)123-3473" style={{ color: '#2F1B14' }}>(555) 123-FIRE</a>
                </div>
                <div className="contact-item">
                  <div className="contact-label" style={{ color: '#D73502' }}>Email</div>
                  <a href="mailto:hello@fuegorestaurant.com" style={{ color: '#2F1B14' }}>hello@fuegorestaurant.com</a>
                </div>
                <div className="contact-item">
                  <div className="contact-label" style={{ color: '#D73502' }}>Hours</div>
                  <p style={{ color: '#2F1B14' }}>Mon-Thu: 11am-10pm<br/>Fri-Sat: 11am-11pm<br/>Sun: 12pm-9pm</p>
                </div>
              </div>
            </FadeInUp>
            <FadeInUp delay={400}>
              <form className="contact-form" style={{ backgroundColor: '#FFF', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 20px rgba(215, 53, 2, 0.1)' }}>
                <div className="form-group">
                  <label style={{ color: '#2F1B14' }}>Name</label>
                  <input type="text" required style={{ borderColor: '#F4A460' }} />
                </div>
                <div className="form-group">
                  <label style={{ color: '#2F1B14' }}>Email</label>
                  <input type="email" required style={{ borderColor: '#F4A460' }} />
                </div>
                <div className="form-group">
                  <label style={{ color: '#2F1B14' }}>Phone</label>
                  <input type="tel" style={{ borderColor: '#F4A460' }} />
                </div>
                <div className="form-group">
                  <label style={{ color: '#2F1B14' }}>Message</label>
                  <textarea rows={4} required style={{ borderColor: '#F4A460' }}></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{ backgroundColor: '#D73502', borderColor: '#D73502', width: '100%' }}>Send Message</button>
              </form>
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}