"use client";

import { FadeInUp } from '@/components/fade-in-up';
import { ShineBorder } from '@/components/shine-border';
import { cn } from '@/lib/utils';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://source.unsplash.com/1920x1080/?handmade tortillas being pressed mexican restaurant kitchen" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          <div className="absolute inset-0 flame-gradient opacity-20" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <FadeInUp delay={0}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight font-[var(--font-heading)] leading-[0.9]">
              Artisanal Mexican Cuisine Meets Scottsdale Sophistication
            </h1>
          </FadeInUp>
          <FadeInUp delay={200}>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Where handmade tortillas, tableside theater, and premium tequila create unforgettable dining experiences
            </p>
          </FadeInUp>
          <FadeInUp delay={400}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href="#booking-cta" 
                className="px-10 py-4 bg-[var(--color-primary)] text-white font-semibold rounded-full text-lg hover:bg-[var(--color-primary)]/90 transition-all duration-300 transform hover:scale-105"
              >
                Reserve Your Table
              </a>
              <a 
                href="#menu-showcase" 
                className="px-10 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full text-lg hover:bg-white hover:text-black transition-all duration-300"
              >
                View Menu
              </a>
            </div>
          </FadeInUp>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Atmosphere Section */}
      <section id="atmosphere" className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://source.unsplash.com/1920x1080/?upscale mexican restaurant interior warm lighting terracotta" 
            alt="" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative text-center text-white max-w-3xl px-6">
          <FadeInUp delay={0}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 font-[var(--font-heading)]">
              An Atmosphere of Warmth & Sophistication
            </h2>
          </FadeInUp>
          <FadeInUp delay={200}>
            <p className="text-xl text-white/80 leading-relaxed">
              Step into a space where traditional Mexican warmth meets contemporary elegance
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Menu Showcase Section */}
      <section id="menu-showcase" className="py-24 px-6 paper-texture">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <FadeInUp delay={0}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[var(--font-heading)] text-[var(--color-accent)]">
                Crafted Daily, Served with Passion
              </h2>
            </FadeInUp>
            <FadeInUp delay={200}>
              <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
                Our signature dishes celebrate authentic Mexican flavors with modern refinement
              </p>
            </FadeInUp>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeInUp delay={0} className="space-y-8">
              <div className="flex justify-between items-start gap-6 pb-6 border-b border-[var(--color-surface)]">
                <div>
                  <h3 className="text-xl font-semibold mb-2 font-[var(--font-heading)]">Street Tacos</h3>
                  <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                    Served on handmade tortillas with your choice of carne asada, carnitas, or grilled fish
                  </p>
                </div>
                <span className="text-[var(--color-accent)] font-medium whitespace-nowrap">Market Price</span>
              </div>
              
              <div className="flex justify-between items-start gap-6 pb-6 border-b border-[var(--color-surface)]">
                <div>
                  <h3 className="text-xl font-semibold mb-2 font-[var(--font-heading)]">Mole Enchiladas</h3>
                  <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                    Traditional enchiladas with our house-made mole poblano, crafted from 20 ingredients
                  </p>
                </div>
                <span className="text-[var(--color-accent)] font-medium whitespace-nowrap">Market Price</span>
              </div>
              
              <div className="flex justify-between items-start gap-6 pb-6 border-b border-[var(--color-surface)]">
                <div>
                  <h3 className="text-xl font-semibold mb-2 font-[var(--font-heading)]">Tableside Guacamole</h3>
                  <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                    Fresh avocados prepared to your taste with traditional molcajete presentation
                  </p>
                </div>
                <span className="text-[var(--color-accent)] font-medium whitespace-nowrap">Market Price</span>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={200} className="space-y-8">
              <div className="flex justify-between items-start gap-6 pb-6 border-b border-[var(--color-surface)]">
                <div>
                  <h3 className="text-xl font-semibold mb-2 font-[var(--font-heading)]">Carne Asada</h3>
                  <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                    Prime beef grilled to perfection, served with fresh tortillas and pico de gallo
                  </p>
                </div>
                <span className="text-[var(--color-accent)] font-medium whitespace-nowrap">Market Price</span>
              </div>
              
              <div className="flex justify-between items-start gap-6 pb-6 border-b border-[var(--color-surface)]">
                <div>
                  <h3 className="text-xl font-semibold mb-2 font-[var(--font-heading)]">Churros</h3>
                  <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                    House-made churros with cinnamon sugar and chocolate dipping sauce
                  </p>
                </div>
                <span className="text-[var(--color-accent)] font-medium whitespace-nowrap">Market Price</span>
              </div>
              
              <div className="mt-8">
                <img 
                  src="https://source.unsplash.com/600x400/?flame grilled carne asada mexican fine dining" 
                  alt="Signature dishes" 
                  className="w-full h-64 object-cover rounded-2xl" 
                />
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Feature Highlight Section */}
      <section id="feature-highlight" className="py-24 px-6 bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto">
          <FadeInUp delay={0}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 font-[var(--font-heading)] text-[var(--color-accent)]">
              The Fuego Difference
            </h2>
          </FadeInUp>
          
          <div className="space-y-32">
            <FadeInUp delay={0}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4 font-[var(--font-heading)]">Handmade Tortillas</h3>
                  <p className="text-lg text-[var(--color-muted)] leading-relaxed">
                    Pressed fresh daily using traditional techniques and premium masa. Each tortilla is a work of art, crafted with the same care and attention our ancestors brought to this ancient practice.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="https://source.unsplash.com/600x400/?handmade tortillas being pressed mexican restaurant kitchen" 
                    alt="Handmade tortillas" 
                    className="w-full h-80 object-cover hover:scale-105 transition duration-500" 
                  />
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={200}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:[&>:first-child]:order-2">
                <div>
                  <h3 className="text-3xl font-bold mb-4 font-[var(--font-heading)]">Tableside Theater</h3>
                  <p className="text-lg text-[var(--color-muted)] leading-relaxed">
                    Fresh guacamole prepared at your table in authentic molcajete bowls. Watch as our skilled team transforms simple ingredients into culinary magic right before your eyes.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="https://source.unsplash.com/600x400/?tableside guacamole preparation molcajete fresh ingredients" 
                    alt="Tableside guacamole" 
                    className="w-full h-80 object-cover hover:scale-105 transition duration-500" 
                  />
                </div>
              </div>
            </FadeInUp>
            
            <FadeInUp delay={400}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4 font-[var(--font-heading)]">Premium Spirits</h3>
                  <p className="text-lg text-[var(--color-muted)] leading-relaxed">
                    50+ carefully curated tequilas and mezcals with expert recommendations. Our spirits program celebrates the artistry of Mexican distillation with selections from renowned and boutique producers.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="https://source.unsplash.com/600x400/?premium tequila bar display bottles backlit amber" 
                    alt="Premium tequila collection" 
                    className="w-full h-80 object-cover hover:scale-105 transition duration-500" 
                  />
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeInUp delay={0}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-[var(--font-heading)] text-[var(--color-accent)]">
              A Feast for the Senses
            </h2>
          </FadeInUp>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            <FadeInUp delay={0} className="break-inside-avoid rounded-xl overflow-hidden">
              <img 
                src="https://source.unsplash.com/400x600/?upscale mexican restaurant interior warm lighting" 
                alt="Restaurant interior" 
                className="w-full hover:scale-105 transition duration-500" 
              />
            </FadeInUp>
            
            <FadeInUp delay={100} className="break-inside-avoid rounded-xl overflow-hidden">
              <img 
                src="https://source.unsplash.com/400x500/?elegant restaurant patio dining scottsdale evening" 
                alt="Patio dining" 
                className="w-full hover:scale-105 transition duration-500" 
              />
            </FadeInUp>
            
            <FadeInUp delay={200} className="break-inside-avoid rounded-xl overflow-hidden">
              <img 
                src="https://source.unsplash.com/400x700/?mexican fine dining plated dish" 
                alt="Fine dining presentation" 
                className="w-full hover:scale-105 transition duration-500" 
              />
            </FadeInUp>
            
            <FadeInUp delay={300} className="break-inside-avoid rounded-xl overflow-hidden">
              <img 
                src="https://source.unsplash.com/400x450/?tequila cocktail bar mexican restaurant" 
                alt="Craft cocktails" 
                className="w-full hover:scale-105 transition duration-500" 
              />
            </FadeInUp>
            
            <FadeInUp delay={400} className="break-inside-avoid rounded-xl overflow-hidden">
              <img 
                src="https://source.unsplash.com/400x550/?mexican restaurant chef cooking flame" 
                alt="Chef at work" 
                className="w-full hover:scale-105 transition duration-500" 
              />
            </FadeInUp>
            
            <FadeInUp delay={500} className="break-inside-avoid rounded-xl overflow-hidden">
              <img 
                src="https://source.unsplash.com/400x480/?mexican restaurant warm lighting atmosphere" 
                alt="Restaurant atmosphere" 
                className="w-full hover:scale-105 transition duration-500" 
              />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24 px-6 bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeInUp delay={0} className="rounded-2xl overflow-hidden">
            <img 
              src="https://source.unsplash.com/700x600/?mexican restaurant chef traditional cooking" 
              alt="Our culinary story" 
              className="w-full h-[600px] object-cover" 
            />
          </FadeInUp>
          
          <FadeInUp delay={200}>
            <div>
              <span className="text-sm font-semibold text-[var(--color-accent)] uppercase tracking-wide">Our Journey</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 font-[var(--font-heading)]">A Passion for Authentic Excellence</h2>
              <p className="text-lg text-[var(--color-muted)] mb-6 leading-relaxed">
                Our culinary journey brings traditional Mexican flavors to Scottsdale's sophisticated palate
              </p>
              <div className="space-y-4 text-[var(--color-muted)] leading-relaxed">
                <p>
                  At Fuego, we believe that exceptional Mexican cuisine begins with respect for tradition and commitment to craftsmanship. Every tortilla is hand-pressed, every mole is carefully balanced, and every tequila is selected for its story.
                </p>
                <p>
                  We've created a space where the warmth of Mexican hospitality meets the refinement Scottsdale deserves. Our kitchen is a theater of authentic techniques, where ancient recipes meet contemporary presentation, creating dishes that honor the past while embracing the future.
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Booking CTA Section */}
      <section id="booking-cta" className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://source.unsplash.com/1920x800/?elegant restaurant patio dining scottsdale evening" 
            alt="" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 flame-gradient opacity-30" />
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center text-white">
          <FadeInUp delay={0}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 font-[var(--font-heading)]">
              Experience Fuego Tonight
            </h2>
          </FadeInUp>
          <FadeInUp delay={200}>
            <p className="text-xl text-white/80 mb-4">
              Open Tuesday-Sunday, 11AM-10PM
            </p>
            <p className="text-sm text-white/60 mb-10">
              Private dining room accommodates up to 40 guests for special events
            </p>
          </FadeInUp>
          <FadeInUp delay={400}>
            <ShineBorder 
              borderRadius={50} 
              borderWidth={2} 
              duration={3} 
              color={['#B85450', '#D4A574']} 
              className="inline-block"
            >
              <a 
                href="tel:+1-555-FUEGO" 
                className="inline-block px-12 py-4 bg-[var(--color-primary)] text-white font-bold rounded-full text-lg hover:bg-[var(--color-primary)]/90 transition-all duration-300 transform hover:scale-105"
              >
                Make Reservation
              </a>
            </ShineBorder>
          </FadeInUp>
          <FadeInUp delay={600}>
            <p className="text-white/70 mt-6">
              Private Dining Available
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col justify-center">
            <FadeInUp delay={0}>
              <h2 className="text-4xl font-bold mb-6 font-[var(--font-heading)] text-[var(--color-accent)]">
                Visit Us in Scottsdale
              </h2>
            </FadeInUp>
            
            <FadeInUp delay={200} className="space-y-6">
              <div>
                <span className="font-semibold block text-[var(--color-accent)]">Location</span>
                <p className="text-[var(--color-muted)]">Scottsdale, Arizona</p>
              </div>
              
              <div>
                <span className="font-semibold block text-[var(--color-accent)]">Hours</span>
                <p className="text-[var(--color-muted)]">Tuesday-Sunday: 11AM-10PM, Closed Mondays</p>
              </div>
              
              <div>
                <span className="font-semibold block text-[var(--color-accent)]">Reservations</span>
                <p className="text-[var(--color-muted)] mb-4">Reservations recommended for optimal dining experience</p>
                <a 
                  href="#booking-cta" 
                  className="inline-block px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg font-medium hover:bg-[var(--color-primary)]/90 transition-colors"
                >
                  Book Your Table
                </a>
              </div>
            </FadeInUp>
          </div>
          
          <FadeInUp delay={400} className="lg:col-span-3 rounded-2xl overflow-hidden bg-[var(--color-surface)] p-8">
            <div className="w-full h-80 bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 rounded-xl flex items-center justify-center text-center">
              <div>
                <div className="w-16 h-16 bg-[var(--color-accent)]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Find Us in Scottsdale</h3>
                <p className="text-[var(--color-muted)] text-sm">Interactive map and directions available</p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}