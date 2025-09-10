import React from 'react';
import './App.css';

// Import your images from the assets folder
import logo from './assets/logo.jpeg';
import motor from './assets/motor.jpeg';
import launchSoon from './assets/launch-soon.jpeg';
import scooterBack from './assets/scooter-back.jpeg';
import autoBack from './assets/auto-back.jpeg';
import scooterFront from './assets/scooter-front.jpeg';
import video from './assets/video.mp4';
import motorimg from './assets/motorimg.jpeg';
import motorpart from './assets/motorpart.jpeg';
import motorrr from './assets/motorrr.jpeg';
import auto1 from './assets/auto1.jpeg';
import auto2 from './assets/auto2.jpeg';


function App() {
  return (
    <div className="app">
      {/* Header Navigation */}
      <header className="header">
        <div className="logo-container">
          <img src={logo} alt="Koyo Gears Logo" className="logo" />
          <span className="logo-text">Koyo Gears</span>
        </div>
        <nav>
          <a href="#export">Exports</a>
          <a href="#tech">Technology</a>
          <a href="#parts">Spares</a>
          <a href="#contact">Partner With Us</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
    <div className="hero-content">
        <h1 className="fade-in">KGI Global</h1>
        <h2 className="fade-in-delay-1">From India to the world: reliable electric mobility for real-world terrain</h2>
        <p className="fade-in-delay-2">
            We export proven L3 e-rickshaws today and unveil our next-gen L5 and L2 platforms—built on high-efficiency motors, smart controllers, and our energy-saving differential tech optimized for hot, dusty, hilly, and humid conditions.
        </p>
        <div className="cta-group fade-in-delay-3">
            <a href="#contact" className="cta-button">Get Export Quote</a>
            <a href="#parts" className="cta-button secondary">View Spare Parts</a>
            <a href="#contact" className="cta-button secondary">Partner With Us</a>
        </div>
    </div>
    <div className="hero-image-container">
        <video autoPlay loop muted playsInline className="hero-image">
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
        </video>
    </div>
</section>

      {/* What we export now Section */}
      <section id="export" className="section-dark">
        <h2>What we export now (Ready to ship)</h2>
        <div className="export-grid">
          {/* Box 1: L3 Passenger Vehicle */}
          <div className="export-item">
            <img src={auto1} alt="L3 Passenger Vehicle" className="export-item-image"/>
            <div className="export-item-content">
              <h3>L3 Passenger Vehicle</h3>
              <p>
                Our L3 Passenger vehicles redefine urban mobility — compact, eco-friendly, and built for comfort. Designed for city commutes, they combine efficiency with reliability, making every ride smoother while saving energy.
              </p>
              <a href="#contact" className="cta-button small">Request a Quote</a>
            </div>
          </div>

          {/* Box 2: L3 Loader Vehicle */}
          <div className="export-item">
            <img src={auto2} alt="L3 Loader Vehicle" className="export-item-image"/>
            <div className="export-item-content">
              <h3>L3 Loader Vehicle</h3>
              <p>
                The L3 Loader is engineered for last-mile cargo solutions. With higher efficiency and robust design, it ensures businesses move faster and greener. Built tough, yet cost-effective, it empowers enterprises to deliver more with less.
              </p>
              <a href="#contact" className="cta-button small">Request a Quote</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why we're different Section */}
      <section id="tech" className="section-light">
        <h2>Why we're different (Tech that pays back)</h2>
        <div className="tech-grid">
            <div className="tech-card">
                <img src={motor} alt="High-Efficiency Motor" className="tech-card-image"/>
                <h4>High-Efficiency Motor Stack</h4>
                <ul>
                    <li>Flat-wire PMSM architecture for lower copper loss and better thermal headroom</li>
                    <li>Tuned torque curve for loaded starts on gradients</li>
                    <li>Controller maps for economy/power/regen, switchable per route profile</li>
                </ul>
            </div>
            <div className="tech-card">
              <img src={motorpart} alt="High-Efficiency Motor" className="tech-card-image"/>
                <h4>Energy-Saving Differential</h4>
                <ul>
                    <li>Low-drag gear geometry helps reduce parasitic loss vs. typical axle sets</li>
                    <li>Optimized ratio choices for cargo/passenger duty cycles to extend real-world range</li>
                </ul>
            </div>
            <div className="tech-card">
              <img src={motorimg} alt="High-Efficiency Motor" className="tech-card-image"/>
                <h4>Integrated Control for Global Terrain</h4>
                <ul>
                    <li>Sealed harnessing, conformal-coated PCBs, and IP-rated enclosures for dust & monsoon environments</li>
                    <li>Adaptive regen + creep control for tight alleys, markets, and stop-go traffic</li>
                </ul>
            </div>
            <div className="tech-card">
              <img src={motorrr} alt="High-Efficiency Motor" className="tech-card-image"/>
                <h4>Charging & Batteries (Flexible)</h4>
                <ul>
                    <li>Compatible with common 48-60-72 V ecosystems; swap-ready packs available via partners</li>
                    <li>Smart BMS integration for cell health, SOH/SOC accuracy, and balanced charge profiles</li>
                </ul>
            </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section id="coming-soon" className="section-dark">
        <h2>Coming Soon</h2>
        <div className="coming-soon-grid">
            <div className="coming-soon-card">
                <div className="coming-soon-image-container">
                    <img src={autoBack} alt="L5 Platform Prototype" className="coming-soon-image"/>
                </div>
                <h3>L5 Platform (Cargo & Passenger)</h3>
                <p>Modular chassis, high-torque powertrain, terrain-tuned differential. Target: best-in-class efficiency and TCO for city + peri-urban routes.</p>
            </div>
            <div className="coming-soon-card">
                <div className="coming-soon-image-container">
                    <img src={scooterFront} alt="L2 Platform Prototype" className="coming-soon-image"/>
                </div>
                <h3>L2 Platform (2-Wheeler Cargo/Delivery)</h3>
                <p>Lightweight, efficient motor + smart controller with city-delivery gearing. Swappable pack options and telematics-ready dash.</p>
            </div>
        </div>
        <p className="disclaimer">Note: Feature and spec details to be announced; visuals are representative.</p>
      </section>

      {/* Spare Parts Section */}
      <section id="parts" className="section-light">
          <h2>Spare Parts (L3 • L5 • L2)</h2>
          <p>One window for genuine service parts and consumables:</p>
          <div className="parts-grid">
              <div><strong>Drivetrain:</strong> motors, controllers, differentials, axles, hubs</div>
              <div><strong>Electricals:</strong> harness sets, DC-DC, BMS, chargers</div>
              <div><strong>Body & Suspension:</strong> panels, lamps, windscreens, springs, dampers, bearings</div>
              <div><strong>High-wear:</strong> brake kits, tires, cables, mirrors, switches</div>
          </div>
          <a href="#contact" className="cta-button">Ask for the Parts Catalog (HSN-mapped)</a>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-dark contact-section">
        <div className="contact-intro">
            <h2>Contact KGI Global</h2>
            <p>Let's get your EVs moving. Tell us your country, target volumes, and desired delivery window.</p>
            <div className="contact-direct">
                <h3>Direct</h3>
                <p><strong>Email:</strong> <a href="mailto:Koyogearsindia@gmail.com">Koyogearsindia@gmail.com</a></p>
                <p><strong>Phone/WhatsApp:</strong> <a href="tel:+919258172967">+91-9258172967</a></p>
                <p><strong>Address:</strong> Meerut, Uttar Pradesh, India</p>
            </div>
        </div>
        <div className="contact-form-container">
            <h3>Partner / Distributor Form</h3>
            <form className="contact-form">
                <input type="text" placeholder="Full name & company" required />
                <input type="text" placeholder="Country & city" required />
                <select required>
                    <option value="">Import role (distributor/fleet/etc.)</option>
                    <option value="distributor">Distributor</option>
                    <option value="fleet">Fleet</option>
                    <option value="dealer">Dealer</option>
                    <option value="govt">Govt</option>
                    <option value="ngo">NGO</option>
                </select>
                <select required>
                    <option value="">Interest (L3/L5/L2/Spares)</option>
                    <option value="l3">L3 Exports</option>
                    <option value="l5">L5 Preview</option>
                    <option value="l2">L2 Preview</option>
                    <option value="parts">Spare Parts</option>
                </select>
                <input type="text" placeholder="Monthly volume target & start date" />
                <textarea placeholder="Message / requirements" rows="4"></textarea>
                <button type="submit" className="cta-button">Submit Inquiry</button>
            </form>
            <p className="form-note">
                <strong>After you submit:</strong> We'll respond with a country-specific info pack: pricing bands, lead times, documentation checklist, and next steps for samples or pilot fleets.
            </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <h4>KGI Global | Made in India, built for the world</h4>
          <p>Email: <a href="mailto:Koyogearsindia@gmail.com">Koyogearsindia@gmail.com</a></p>
          <p>Phone/WhatsApp: +91-9258172967</p>
          <p>Address: Meerut, Uttar Pradesh, India</p>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Koyo Gears India Private Limited. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;