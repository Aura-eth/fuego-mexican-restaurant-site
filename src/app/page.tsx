"use client";

import { FadeInUp } from '@/components/fade-in-up';
import { ShineBorder } from '@/components/shine-border';
import { AnimatedGrid } from '@/components/animated-grid';
import { cn } from '@/lib/utils';

export default function HomePage() {
  return (
    <>
      <style jsx>{`
        .flame-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 70%, rgba(215, 53, 2, 0.15) 0%, transparent 50%),
                      radial-gradient(circle at 80% 30%, rgba(255, 179, 71, 0.1) 0%, transparent 40%);
          pointer-events: none;
        }
        
        .ember-particles {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        
        .ember-particles::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(1px 1px at 20% 30%, rgba(255, 179, 71, 0.8), transparent),
            radial-gradient(2px 2px at 40% 70%, rgba(215, 53, 2, 0.6), transparent),
            radial-gradient(1px 1px at 90% 40%, rgba(255, 179, 71, 0.7), transparent);
          animation: float 8s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        .flame-flicker {
          transition: all 0.3s ease;
        }
        
        .flame-flicker:hover {
          background: linear-gradient(135deg, rgba(215, 53, 2, 0.9) 0%, rgba(139, 69, 19, 0.8) 100%);
          box-shadow: 0 0 30px rgba(215, 53, 2, 0.4);
        }
        
        .brush-divider {
          height: 8px;
          background: linear-gradient(90deg, transparent, rgba(215, 53, 2, 0.8), rgba(255, 179, 71, 0.6), rgba(215, 53, 2, 0.8), transparent);
          mask: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 8"><path d="M0,4 Q25,0 50,4 T100,4 L100,8 Q75,6 50,8 T0,8 Z" fill="white"/></svg>');
          margin: 4rem 0;
        }
      `}</style>
      
      {/* Hero Section */}
      <section className="hero" style={{ position: 'relative' }}>
        <div className="hero-bg" style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(26, 14, 10, 0.7), rgba(26, 14, 10, 0.9)), url(https://source.unsplash.com/1920x1080/?authentic%20mexican%20restaurant%20interior%20warm%20lighting%20terracotta)',
          backgroundAttachment: 'fixed'
        }}></div>
        <div className="flame-overlay"></div>
        <div className="ember-particles"></div>
        <div className="hero-content">
          <FadeInUp delay={0}>
            <p className="hero-subtitle">Authentic Mexican Cuisine</p>
          </FadeInUp>
          <FadeInUp delay={200}>
            <h1 className="hero-title">Taste the Fire of México</h1>
          </FadeInUp>
          <FadeInUp delay={400}>
            <p className="hero-desc">Authentic flavors, bold spices, and passionate cooking ignite every dish at Fuego</p>
          </FadeInUp>
          <FadeInUp delay={600}>
            <div className="hero-buttons">
              <a href="#reservations" className="btn-primary">Reserve Your Table</a>
              <a href="#menu" className="btn-outline">View Menu</a>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section id="menu" className="section" style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(26, 14, 10, 0.9), rgba(26, 14, 10, 0.95)), url(https://source.unsplash.com/1920x1080/?traditional%20mexican%20food%20flames%20grilling%20dramatic%20lighting)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -1
        }}></div>
        <div className="section-inner">
          <div className="section-header">
            <FadeInUp delay={0}>
              <p className="section-label">Our Signature Dishes</p>
            </FadeInUp>
            <FadeInUp delay={200}>
              <h2 className="section-title">From Fire to Flavor</h2>
            </FadeInUp>
            <FadeInUp delay={400}>
              <p className="section-desc">Each dish is crafted with traditional techniques, premium ingredients, and the passionate spirit of Mexican culinary artistry.</p>
            </FadeInUp>
          </div>
          <div className="services-grid">
            <FadeInUp delay={0}>
              <div className="service-card flame-flicker">
                <h3>Carne Asada Suprema</h3>
                <div className="price">$28</div>
                <p>Prime beef grilled over mesquite flames, served with handmade tortillas, guacamole, and charred salsa verde.</p>
                <ul className="service-features">
                  <li>Wood-fired grilled</li>
                  <li>House-made tortillas</li>
                  <li>Traditional sides</li>
                </ul>
              </div>
            </FadeInUp>
            <FadeInUp delay={200}>
              <div className="service-card flame-flicker">
                <h3>Mole Poblano Tradicional</h3>
                <div className="price">$24</div>
                <p>Chicken breast bathed in our signature mole with 23 ingredients, including three types of chiles and Mexican chocolate.</p>
                <ul className="service-features">
                  <li>23-ingredient mole</li>
                  <li>Family recipe</li>
                  <li>Served with rice & beans</li>
                </ul>
              </div>
            </FadeInUp>
            <FadeInUp delay={400}>
              <div className="service-card flame-flicker">
                <h3>Pescado Veracruzano</h3>
                <div className="price">$26</div>
                <p>Fresh red snapper in a vibrant sauce of tomatoes, olives, capers, and jalapeños, inspired by the Gulf Coast.</p>
                <ul className="service-features">
                  <li>Daily fresh catch</li>
                  <li>Veracruz-style sauce</li>
                  <li>Coastal tradition</li>
                </ul>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      <div className="brush-divider"></div>

      {/* Experience Section */}
      <section id="experience" className="section section-alt" style={{ position: 'relative' }}>
        <AnimatedGrid numSquares={50} maxOpacity={0.1} duration={4000} color="#D73502" className="absolute inset-0" />
        <div className="section-inner">
          <div className="section-header">
            <FadeInUp delay={0}>
              <p className="section-label">The Fuego Experience</p>
            </FadeInUp>
            <FadeInUp delay={200}>
              <h2 className="section-title">More Than a Meal</h2>
            </FadeInUp>
            <FadeInUp delay={400}>
              <p className="section-desc">At Fuego, we don't just serve Mexican food — we serve memories of abuela's kitchen, the warmth of family gatherings, and the bold spirit of México. Every recipe carries generations of tradition, every ingredient tells a story, and every meal becomes a celebration.</p>
            </FadeInUp>
          </div>
          <div className="experience-grid">
            <FadeInUp delay={0}>
              <div className="experience-step">
                <div className="experience-number">01</div>
                <h3 className="experience-title">Traditional Techniques</h3>
                <p className="experience-desc">Our chefs master time-honored methods passed down through generations, from hand-grinding spices to wood-fire cooking.</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={200}>
              <div className="experience-step">
                <div className="experience-number">02</div>
                <h3 className="experience-title">Premium Ingredients</h3>
                <p className="experience-desc">We source the finest Mexican chiles, heritage corn, grass-fed meats, and fresh seafood to honor each dish's authentic flavors.</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={400}>
              <div className="experience-step">
                <div className="experience-number">03</div>
                <h3 className="experience-title">Passionate Presentation</h3>
                <p className="experience-desc">Every plate is a canvas where culinary artistry meets Mexican heritage, creating an unforgettable dining experience.</p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Reservations CTA */}
      <section id="reservations" className="cta-section">
        <div className="section-inner">
          <FadeInUp delay={0}>
            <ShineBorder
              borderRadius={16}
              borderWidth={2}
              duration={3000}
              color={["#D73502", "#FFB347"]}
              className="p-12 text-center"
            >
              <h2 style={{ color: "#F5E6D3", marginBottom: "1rem" }}>Ready to Ignite Your Senses?</h2>
              <p style={{ color: "#F5E6D3", marginBottom: "2rem", opacity: 0.9 }}>Book your table now and experience the authentic fire of Mexican cuisine. Limited seating available for the ultimate culinary journey.</p>
              <div className="hero-buttons">
                <a href="tel:555-123-3843" className="btn-primary">Call for Reservations</a>
                <a href="#location" className="btn-outline">Visit Us</a>
              </div>
            </ShineBorder>
          </FadeInUp>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="section" style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(26, 14, 10, 0.85), rgba(26, 14, 10, 0.9)), url(https://source.unsplash.com/1920x1080/?rustic%20mexican%20cantina%20bar%20tequila%20bottles%20atmospheric)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -1
        }}></div>
        <div className="ember-particles"></div>
        <div className="section-inner">
          <div className="section-header">
            <FadeInUp delay={0}>
              <p className="section-label">Visit Fuego</p>
            </FadeInUp>
            <FadeInUp delay={200}>
              <h2 className="section-title">Find Your Fire</h2>
            </FadeInUp>
            <FadeInUp delay={400}>
              <p className="section-desc">Located in the heart of the Arts District, our cantina welcomes you with warm hospitality and an atmosphere that celebrates the vibrant culture of México.</p>
            </FadeInUp>
          </div>
          <div className="contact-section">
            <FadeInUp delay={0}>
              <div className="contact-info">
                <div className="contact-item">
                  <p className="contact-label">Address</p>
                  <p>123 Cantina Street<br/>Downtown Arts District<br/>Los Angeles, CA 90012</p>
                </div>
                <div className="contact-item">
                  <p className="contact-label">Phone</p>
                  <a href="tel:555-123-3843">(555) 123-FUEGO</a>
                </div>
                <div className="contact-item">
                  <p className="contact-label">Hours</p>
                  <p>Mon-Thu: 5:00 PM - 10:00 PM<br/>Fri-Sat: 5:00 PM - 11:00 PM<br/>Sun: 4:00 PM - 9:00 PM</p>
                </div>
                <div className="contact-item">
                  <p className="contact-label">Parking</p>
                  <p>Complimentary valet service available<br/>Street parking and nearby lots</p>
                </div>
              </div>
            </FadeInUp>
            <FadeInUp delay={200}>
              <form className="contact-form">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <input type="email" placeholder="Email Address" required />
                  </div>
                  <div className="form-group">
                    <input type="tel" placeholder="Phone Number" />
                  </div>
                </div>
                <div className="form-group">
                  <input type="date" required />
                </div>
                <div className="form-group">
                  <select required>
                    <option value="">Party Size</option>
                    <option value="2">2 guests</option>
                    <option value="3">3 guests</option>
                    <option value="4">4 guests</option>
                    <option value="5">5 guests</option>
                    <option value="6+">6+ guests</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea placeholder="Special requests or dietary restrictions" rows={4}></textarea>
                </div>
                <button type="submit" className="btn-primary">Request Reservation</button>
              </form>
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}