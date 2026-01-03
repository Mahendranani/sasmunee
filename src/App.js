import React, { useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, useSpring } from 'framer-motion';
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

// Animation wrappers for scroll-triggered animations
const AnimateOnScroll = ({ children, variants, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
};

function App() {

  const heroRef = useRef(null);

  // Get scroll progress for parallax
  const { scrollYProgress } = useScroll();

  // Smooth spring physics for parallax
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Parallax effect for hero section
  const heroY = useTransform(smoothProgress, [0, 0.3], [0, 150]);

  const heroOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0.5]);

  // Smooth scroll setup and loading animation
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';


    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  // Smooth scroll handler for navigation links
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const offset = 88; // navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Enhanced Animation variants with mobile optimization
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  // Floating animation for hero image
  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <div className="app">
      {/* NAVBAR */}
      <motion.header
        className="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="navbar-inner">
          <motion.div
            className="navbar-left"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <img className="logo-mark" src={logo} alt="Sesamune Logo" />
          </motion.div>
          <nav className="navbar-links">
            <motion.a
              href="#home"
              onClick={(e) => handleSmoothScroll(e, '#home')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Home
            </motion.a>
            <motion.a
              href="#why"
              onClick={(e) => handleSmoothScroll(e, '#why')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Why Sesamune
            </motion.a>
            <motion.a
              href="#benefits"
              onClick={(e) => handleSmoothScroll(e, '#benefits')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Benefits
            </motion.a>
            <motion.a
              href="#story"
              onClick={(e) => handleSmoothScroll(e, '#story')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Our Story
            </motion.a>
            <motion.a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              className="nav-contact"
              whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(0,0,0,0.15)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Contact
            </motion.a>
          </nav>

          {/* Mobile Menu Icon */}
          <motion.div
            className="mobile-menu-icon"
            whileTap={{ scale: 0.9 }}
          >
            <span></span>
            <span></span>
            <span></span>
          </motion.div>
        </div>
      </motion.header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero" ref={heroRef}>
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div className="hero-brand-mobile" variants={fadeInUp}>
              <motion.img
                className="logo-mark"
                src={logo}
                alt="Sesamune"
                whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
            <motion.h1 variants={fadeInUp}>
              Plant-Based Ancient Superfood for Modern Wellness
            </motion.h1>
            <motion.p className="hero-subtitle" variants={fadeInUp}>
              A functional wellness drink crafted from sesame seeds and jaggery &mdash;
              two ingredients trusted for over 5,000 years and refined for today&apos;s
              performance-driven life.
            </motion.p>

            <motion.ul className="hero-list" variants={staggerContainer}>
              <motion.li
                variants={fadeInUp}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <svg className="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h7l-1 8 12-14h-7l-1-6z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Naturally energizing.
              </motion.li>
              <motion.li
                variants={fadeInUp}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <svg className="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Clean ingredients.
              </motion.li>
              <motion.li
                variants={fadeInUp}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <svg className="hero-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 7v10M16 7v10M12 5v14" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Real, everyday nutrition.
              </motion.li>
            </motion.ul>

            <motion.p className="hero-tagline" variants={fadeInUp}>
              Steady energy. Strong bones. Real nourishment.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeInUp}>
              <motion.button
                className="btn btn-filled"
                whileHover={{ scale: 1.05, y: -3, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, type: "spring", stiffness: 400 }}
                onClick={(e) => handleSmoothScroll(e, '#story')}
              >
                Our Story
              </motion.button>
              <motion.button
                className="btn btn-outline"
                whileHover={{ scale: 1.05, y: -3, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, type: "spring", stiffness: 400 }}
                onClick={(e) => handleSmoothScroll(e, '#contact')}
              >
                Contact
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <motion.img
              src={hero}
              alt="Sesamune Bottle"
              className="hero-bottle-img"
              whileHover={{
                scale: 1.05,
                rotate: [0, -2, 2, -2, 0],
                transition: { duration: 0.5 }
              }}
              animate={floatingAnimation}
            />
          </motion.div>
        </section>

        {/* WHY SECTION */}
        <section id="why" className="section section-why">
          <div className="section-inner">
            <AnimateOnScroll variants={fadeInLeft}>
              <div className="section-image">
                <motion.img
                  src={her02}
                  alt="Ingredients and Bottle"
                  className="bottle-card-img"
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 15px 40px rgba(0,0,0,0.15)"
                  }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll variants={fadeInRight}>
              <div className="section-text">
                <motion.h2
                  whileInView={{ scale: [0.9, 1] }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  Why Sesamune Exists
                </motion.h2>
                <h3>Fuel Without Borrowing From Tomorrow</h3>
                <div className="section-text-content">
                  <p>Most health drinks promise quick energy, but that energy comes at a cost &mdash; sudden spikes, inevitable crashes, and synthetic fixes that don&apos;t support long-term health.</p>
                  <p>Sesamune takes a different approach. It is built on the principle that real energy should be steady, not instant, and nourishing rather than overstimulating.</p>
                  <p>It follows the way traditional nutrition has always worked: slow, mineral-rich, balanced, and easy for the body to absorb.</p>
                  <p>This is not a shortcut. It&apos;s a return to fundamentals done right.</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section id="benefits" className="section section-benefits">
          <div className="section-inner column">
            <AnimateOnScroll variants={fadeInUp}>
              <motion.h2
                whileInView={{ scale: [0.9, 1] }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                What Makes Sesamune Different
              </motion.h2>
            </AnimateOnScroll>
            <div className="benefit-grid">

              <AnimateOnScroll variants={fadeInUp}>
                <article className="benefit-item">
                  <motion.img
                    src={benefit1}
                    alt="Nutrient Density"
                    className="benefit-image"
                    whileHover={{
                      scale: 1.05,
                      rotate: 2,
                      boxShadow: "0 15px 40px rgba(0,0,0,0.15)"
                    }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div
                    className="benefit-text"
                    whileInView={{ x: [30, 0], opacity: [0, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3>Nutrient Density You Can Measure</h3>
                    <p>Whole-food nutrition from sesame and jaggery &mdash; delivering naturally occurring iron, calcium, magnesium, plant protein, healthy fats, and essential trace minerals. Clean, bioavailable nutrition your body actually absorbs.</p>
                  </motion.div>
                </article>
              </AnimateOnScroll>

              <AnimateOnScroll variants={fadeInUp}>
                <article className="benefit-item benefit-item-reverse">
                  <motion.div
                    className="benefit-text"
                    whileInView={{ x: [-30, 0], opacity: [0, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3>Natural Energy That Lasts</h3>
                    <p>Energy powered by sesame fats, plant protein, and natural sugars from jaggery. Delivers steady, calm energy throughout the day without jitters, spikes, or crashes.</p>
                  </motion.div>
                  <motion.img
                    src={benefit2}
                    alt="Natural Energy"
                    className="benefit-image"
                    whileHover={{
                      scale: 1.05,
                      rotate: -2,
                      boxShadow: "0 15px 40px rgba(0,0,0,0.15)"
                    }}
                    transition={{ duration: 0.4 }}
                  />
                </article>
              </AnimateOnScroll>

              <AnimateOnScroll variants={fadeInUp}>
                <article className="benefit-item">
                  <motion.img
                    src={benefit3}
                    alt="Long Term Strength"
                    className="benefit-image"
                    whileHover={{
                      scale: 1.05,
                      rotate: 2,
                      boxShadow: "0 15px 40px rgba(0,0,0,0.15)"
                    }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div
                    className="benefit-text"
                    whileInView={{ x: [30, 0], opacity: [0, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3>Strength for the Long Term</h3>
                    <p>A balanced combination of calcium, magnesium, and manganese supports bone density, joint health, muscle function, and long-term preventive wellness.</p>
                  </motion.div>
                </article>
              </AnimateOnScroll>

              <AnimateOnScroll variants={fadeInUp}>
                <article className="benefit-item benefit-item-reverse">
                  <motion.div
                    className="benefit-text"
                    whileInView={{ x: [-30, 0], opacity: [0, 1] }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3>Iron That Actually Works</h3>
                    <p>Iron-rich jaggery paired with sesame&apos;s mineral profile helps improve absorption naturally. Designed for women, vegetarians, and active lifestyles without the digestive discomfort of synthetic iron.</p>
                  </motion.div>
                  <motion.img
                    src={benefit4}
                    alt="Iron absorption"
                    className="benefit-image"
                    whileHover={{
                      scale: 1.05,
                      rotate: -2,
                      boxShadow: "0 15px 40px rgba(0,0,0,0.15)"
                    }}
                    transition={{ duration: 0.4 }}
                  />
                </article>
              </AnimateOnScroll>
            </div>
          </div>
        </section>

        {/* WHO IS FOR SECTION */}
        <section id="story" className="section section-who">
          <div className="section-inner column">
            <AnimateOnScroll variants={fadeInUp}>
              <motion.h2
                className="who-heading"
                whileInView={{ scale: [0.9, 1] }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                Who Sesamune Is For
              </motion.h2>
            </AnimateOnScroll>

            <motion.div
              className="who-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.img
                src={who1}
                alt="Lifestyle 1"
                className="who-card-img"
                variants={scaleIn}
                whileHover={{
                  y: -15,
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.img
                src={who2}
                alt="Lifestyle 2"
                className="who-card-img"
                variants={scaleIn}
                whileHover={{
                  y: -15,
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.img
                src={who3}
                alt="Lifestyle 3"
                className="who-card-img"
                variants={scaleIn}
                whileHover={{
                  y: -15,
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            <AnimateOnScroll variants={fadeInUp}>
              <p className="who-description">
                Sesamune is designed for professionals seeking steady energy without burnout,
                athletes who prefer food-based nutrition over powders, women who need iron that
                is gentle on digestion, parents choosing better daily nourishment, older adults
                focused on bone health, and plant-based eaters who expect complete nutrition.
                <br /><br />
                If you read ingredient lists, Sesamune is for you.
              </p>
            </AnimateOnScroll>
          </div>
        </section>

        {/* TASTE EXPERIENCE SECTION */}
        <section className="section section-taste">
          <div className="section-inner column">
            <AnimateOnScroll variants={fadeInUp}>
              <motion.h2
                whileInView={{ scale: [0.9, 1] }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                Taste Experience
              </motion.h2>
            </AnimateOnScroll>
            <motion.div
              className="testimonial-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.article
                className="testimonial-card"
                variants={fadeInUp}
                whileHover={{
                  y: -15,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="stars"
                  aria-hidden="true"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ★★★★★
                </motion.div>
                <p className="quote">"Sesamune fits perfectly into my daily routine. The energy feels steady and natural, without the crash I usually get from other drinks."</p>
                <p className="role">&mdash; Working Professional</p>
              </motion.article>
              <motion.article
                className="testimonial-card"
                variants={fadeInUp}
                whileHover={{
                  y: -15,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="stars"
                  aria-hidden="true"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, delay: 0.3, repeat: Infinity }}
                >
                  ★★★★★
                </motion.div>
                <p className="quote">"I prefer food-based nutrition, and Sesamune delivers exactly that. Clean ingredients, great taste, and no heaviness."</p>
                <p className="role">&mdash; Fitness Enthusiast</p>
              </motion.article>
              <motion.article
                className="testimonial-card"
                variants={fadeInUp}
                whileHover={{
                  y: -15,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="stars"
                  aria-hidden="true"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, delay: 0.6, repeat: Infinity }}
                >
                  ★★★★★
                </motion.div>
                <p className="quote">"Finding iron that doesn&apos;t upset digestion was difficult. Sesamune has made a real difference for me."</p>
                <p className="role">&mdash; Customer Review</p>
              </motion.article>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contact" className="footer">
        <motion.div
          className="footer-top"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {/* Left: Brand */}
          <motion.div className="footer-brand" variants={fadeInUp}>
            <motion.img
              className="logo-mark"
              src={logo}
              alt="Sesamune Logo"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>

          {/* Center: Nav and Tagline */}
          <motion.div className="footer-center" variants={fadeInUp}>
            <nav className="footer-nav">
              <motion.a
                href="#home"
                onClick={(e) => handleSmoothScroll(e, '#home')}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Home
              </motion.a>
              <motion.a
                href="#why"
                onClick={(e) => handleSmoothScroll(e, '#why')}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Why Sesamune
              </motion.a>
              <motion.a
                href="#benefits"
                onClick={(e) => handleSmoothScroll(e, '#benefits')}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Benefits
              </motion.a>
              <motion.a
                href="#story"
                onClick={(e) => handleSmoothScroll(e, '#story')}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Our Story
              </motion.a>
            </nav>
            <p className="footer-tagline">
              Built on honesty. Backed by tradition. Made for everyday wellness.
            </p>
          </motion.div>

          {/* Right: Invisible Spacer to balance layout */}
          <div className="footer-spacer" aria-hidden="true"></div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <span>© 2025 Sesamune. All rights reserved.</span>
        </motion.div>
      </footer>
    </div>
  );
}

export default App;