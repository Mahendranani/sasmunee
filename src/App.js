import React from 'react';
import './App.css';
import logo from './assets/logo1.png';
import hero from './assets/hero.png';
import her02 from './assets/her02.png';
import who1 from './assets/who-1.png';
import who2 from './assets/who-2.png';
import who3 from './assets/who-3.png';
import benefit1 from './assets/benefit-1.png';
import benefit2 from './assets/benefit-2.png';
import benefit3 from './assets/benefit-3.png';
import benefit4 from './assets/benefit-4.png';
function App() {
  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="navbar-left">
            <img className="logo-mark" src={logo} alt="Sesamune Logo" />
            
          </div>
          <nav className="navbar-links">
            <a href="#home">Home</a>
            <a href="#why">Why Sesamune</a>
            <a href="#benefits">Benefits</a>
            <a href="#story">Our Story</a>
            <a href="#contact" className="nav-contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="hero-brand-mobile">
                <img className="logo-mark" src={logo} alt="Sesamune" />
            </div>
            <h1>Plant-Based Ancient Superfood for Modern Wellness</h1>
            <p className="hero-subtitle">
              A functional wellness drink crafted from sesame seeds and jaggery &mdash;
              two ingredients trusted for over 5,000 years and refined for today&apos;s
              performance-driven life.
            </p>

            <ul className="hero-list">
              <li>
                <svg className="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h7l-1 8 12-14h-7l-1-6z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Naturally energizing.
              </li>
              <li>
                <svg className="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Clean ingredients.
              </li>
              <li>
                <svg className="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 7v10M16 7v10M12 5v14" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Real, everyday nutrition.
              </li>
            </ul>

            <p className="hero-tagline">Steady energy. Strong bones. Real nourishment.</p>

            <div className="hero-actions">
              <button className="btn btn-filled">Our Story</button>
              <button className="btn btn-outline">Contact</button>
            </div>
          </div>

          <div className="hero-image">
            <img 
              src={hero} 
              alt="Sesamune Bottle" 
              className="hero-bottle-img" 
            />
          </div>
        </section>

        {/* WHY SECTION */}
        <section id="why" className="section section-why">
          <div className="section-inner">
            <div className="section-image">
              <img 
                src={her02} 
                alt="Ingredients and Bottle" 
                className="bottle-card-img" 
              />
            </div>
            <div className="section-text">
              <h2>Why Sesamune Exists</h2>
              <h3>Fuel Without Borrowing From Tomorrow</h3>
              <div className="section-text-content">
                <p>Most health drinks promise quick energy, but that energy comes at a cost &mdash; sudden spikes, inevitable crashes, and synthetic fixes that don&apos;t support long-term health.</p>
                <p>Sesamune takes a different approach. It is built on the principle that real energy should be steady, not instant, and nourishing rather than overstimulating.</p>
                <p>It follows the way traditional nutrition has always worked: slow, mineral-rich, balanced, and easy for the body to absorb.</p>
                <p>This is not a shortcut. It&apos;s a return to fundamentals done right.</p>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section id="benefits" className="section section-benefits">
          <div className="section-inner column">
            <h2>What Makes Sesamune Different</h2>
            <div className="benefit-grid">
              
              <article className="benefit-item">
               <img src={benefit1} alt="Nutrient Density" className="benefit-image" />
                <div className="benefit-text">
                  <h3>Nutrient Density You Can Measure</h3>
                  <p>Whole-food nutrition from sesame and jaggery &mdash; delivering naturally occurring iron, calcium, magnesium, plant protein, healthy fats, and essential trace minerals. Clean, bioavailable nutrition your body actually absorbs.</p>
                </div>
              </article>

              <article className="benefit-item benefit-item-reverse">
                <div className="benefit-text">
                  <h3>Natural Energy That Lasts</h3>
                  <p>Energy powered by sesame fats, plant protein, and natural sugars from jaggery. Delivers steady, calm energy throughout the day without jitters, spikes, or crashes.</p>
                </div>
                <img src={benefit2} alt="Natural Energy" className="benefit-image" />
              </article>

              <article className="benefit-item">
                <img src={benefit3} alt="Long Term Strength" className="benefit-image" />
                <div className="benefit-text">
                  <h3>Strength for the Long Term</h3>
                  <p>A balanced combination of calcium, magnesium, and manganese supports bone density, joint health, muscle function, and long-term preventive wellness.</p>
                </div>
              </article>

              <article className="benefit-item benefit-item-reverse">
                <div className="benefit-text">
                  <h3>Iron That Actually Works</h3>
                  <p>Iron-rich jaggery paired with sesame&apos;s mineral profile helps improve absorption naturally. Designed for women, vegetarians, and active lifestyles without the digestive discomfort of synthetic iron.</p>
                </div>
                <img src={benefit4} alt="Iron absorption" className="benefit-image" />
              </article>
            </div>
          </div>
        </section>

        {/* WHO IS FOR SECTION */}
        <section id="story" className="section section-who">
          <div className="section-inner column">
            <h2 className="who-heading">Who Sesamune Is For</h2>

            <div className="who-grid">
              <img src={who1} alt="Lifestyle 1" className="who-card-img" />
              <img src={who2} alt="Lifestyle 2" className="who-card-img" />
              <img src={who3} alt="Lifestyle 3" className="who-card-img" />
            </div>

            <p className="who-description">
              Sesamune is designed for professionals seeking steady energy without burnout,
              athletes who prefer food-based nutrition over powders, women who need iron that
              is gentle on digestion, parents choosing better daily nourishment, older adults
              focused on bone health, and plant-based eaters who expect complete nutrition.
              <br /><br />
              If you read ingredient lists, Sesamune is for you.
            </p>
          </div>
        </section>

        {/* TASTE EXPERIENCE SECTION */}
        <section className="section section-taste">
          <div className="section-inner column">
            <h2>Taste Experience</h2>
            <div className="testimonial-grid">
              <article className="testimonial-card">
                <div className="stars" aria-hidden="true">★★★★★</div>
                <p className="quote">"Sesamune fits perfectly into my daily routine. The energy feels steady and natural, without the crash I usually get from other drinks."</p>
                <p className="role">&mdash; Working Professional</p>
              </article>
              <article className="testimonial-card">
                <div className="stars" aria-hidden="true">★★★★★</div>
                <p className="quote">"I prefer food-based nutrition, and Sesamune delivers exactly that. Clean ingredients, great taste, and no heaviness."</p>
                <p className="role">&mdash; Fitness Enthusiast</p>
              </article>
              <article className="testimonial-card">
                <div className="stars" aria-hidden="true">★★★★★</div>
                <p className="quote">"Finding iron that doesn&apos;t upset digestion was difficult. Sesamune has made a real difference for me."</p>
                <p className="role">&mdash; Customer Review</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          {/* Left: Brand */}
          <div className="footer-brand">
            <img className="logo-mark" src={logo} alt="Sesamune Logo" />
            
          </div>
          
          {/* Center: Nav and Tagline */}
          <div className="footer-center">
            <nav className="footer-nav">
              <a href="#home">Home</a>
              <a href="#why">Why Sesamune</a>
              <a href="#benefits">Benefits</a>
              <a href="#story">Our Story</a>
            </nav>
            <p className="footer-tagline">
              Built on honesty. Backed by tradition. Made for everyday wellness.
            </p>
          </div>
          
          {/* Right: Invisible Spacer to balance layout */}
          <div className="footer-spacer" aria-hidden="true"></div>
        </div>
        
        <div className="footer-bottom">
          <span>© 2025 Sesamune. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;