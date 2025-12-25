import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState('All');
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    players: '1',
    plan: 'hourly',
    specialRequests: ''
  });
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    contactMethod: 'email'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Data
  const games = [
    { id: 1, name: "Virtual Reality Arena", category: "VR", description: "Immersive VR experiences with state-of-the-art equipment", featured: true },
    { id: 2, name: "Competitive PC Gaming", category: "PC", description: "High-end gaming PCs with RTX 4090, 240Hz monitors", featured: true },
    { id: 3, name: "Console Lounge", category: "Console", description: "PS5, Xbox Series X, Nintendo Switch with 4K TVs", featured: true },
    { id: 4, name: "Classic Arcade", category: "Arcade", description: "Retro arcade cabinets from the 80s and 90s", featured: false },
    { id: 5, name: "Racing Simulators", category: "Simulator", description: "Professional racing simulators with force feedback", featured: true },
    { id: 6, name: "Fighting Game Station", category: "Console", description: "Dedicated fighting game setups with arcade sticks", featured: false },
  ];

  const events = [
    { id: 1, title: "Weekly Fortnite Tournament", date: "2024-12-28", time: "19:00", location: "Main Arena", description: "Weekly competitive Fortnite tournament with cash prizes", featured: true },
    { id: 2, title: "Valorant Championship", date: "2024-12-30", time: "10:00", location: "PC Gaming Hall", description: "Monthly Valorant 5v5 tournament", featured: true },
    { id: 3, title: "VR Esports League", date: "2024-12-29", time: "14:00", location: "VR Arena", description: "Competitive VR gaming tournament", featured: true },
  ];

  const pricingPlans = [
    { id: 1, planName: "Hourly Pass", price: "$25", duration: "per hour", features: ["Access to all gaming stations", "Basic headset included", "Free Wi-Fi", "Complimentary drink"], popular: false },
    { id: 2, planName: "Daily Pass", price: "$60", duration: "full day", features: ["Unlimited access for 8 hours", "Premium headset included", "Free Wi-Fi", "2 complimentary drinks", "10% discount on food"], popular: true },
    { id: 3, planName: "Weekly Membership", price: "$200", duration: "per week", features: ["Unlimited access for 7 days", "Premium headset included", "Free Wi-Fi", "4 complimentary drinks daily", "20% discount on food"], popular: false },
  ];

  const testimonials = [
    { id: 1, name: "Alex Johnson", role: "Professional Gamer", content: "The best gaming facility I've ever been to. Equipment is top-notch!", rating: 5 },
    { id: 2, name: "Sarah Miller", role: "VR Enthusiast", content: "The VR arena is incredible! Always well-maintained and amazing experiences.", rating: 5 },
    { id: 3, name: "Mike Rodriguez", role: "Weekend Warrior", content: "Perfect spot for hanging out with friends. Great selection and reasonable prices.", rating: 4 },
  ];

  const teamMembers = [
    { id: 1, name: "Marcus Lee", role: "Founder & CEO", bio: "Former professional esports player" },
    { id: 2, name: "Taylor Brooks", role: "Head of Events", bio: "Event coordinator specializing in gaming tournaments" },
    { id: 3, name: "Jordan Smith", role: "Tech Manager", bio: "Hardware specialist ensuring peak performance" },
  ];

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop", alt: "Gaming Arena", title: "Main Gaming Arena", category: "facility" },
    { src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop", alt: "VR Zone", title: "VR Gaming Zone", category: "vr" },
    { src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop", alt: "Tournament", title: "Tournament Finals", category: "events" },
    { src: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400&h=300&fit=crop", alt: "PC Setup", title: "Professional Gaming PCs", category: "pc" },
    { src: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?w=400&h=300&fit=crop", alt: "Lounge", title: "Player Lounge", category: "facility" },
    { src: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=300&fit=crop", alt: "Console Area", title: "Console Gaming", category: "console" },
  ];

  const features = [
    {
      icon: <i className="fas fa-microchip"></i>,
      title: "Cutting-Edge Hardware",
      description: "RTX 4090 GPUs, 240Hz monitors, and professional-grade peripherals"
    },
    {
      icon: <i className="fas fa-trophy"></i>,
      title: "Tournament Arena",
      description: "Regular esports tournaments with cash prizes and sponsors"
    },
    {
      icon: <i className="fas fa-users"></i>,
      title: "Community Hub",
      description: "Connect with fellow gamers and join community events"
    },
    {
      icon: <i className="fas fa-headset"></i>,
      title: "Streaming Ready",
      description: "Dedicated streaming booths with professional equipment"
    },
    {
      icon: <i className="fas fa-crown"></i>,
      title: "VIP Experience",
      description: "Exclusive VIP lounge with premium amenities"
    },
    {
      icon: <i className="fas fa-coffee"></i>,
      title: "Refreshment Zone",
      description: "Energy drinks, snacks, and healthy options available"
    }
  ];

  const categories = ['All', 'PC', 'Console', 'VR', 'Arcade', 'Simulator'];
  const galleryCategories = ['All', 'facility', 'vr', 'pc', 'console', 'events'];
  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
    '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM',
    '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'
  ];

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'games', label: 'Games' },
    { id: 'events', label: 'Events' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
    { id: 'booking', label: 'Booking' },
  ];

  const scrollToSection = (sectionId) => {
    setActivePage(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setBookingData({
        name: '',
        email: '',
        date: '',
        time: '',
        players: '1',
        plan: 'hourly',
        specialRequests: ''
      });
    }, 3000);
  };

  const handleBookingChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setContactData({
      name: '',
      email: '',
      phone: '',
      message: '',
      contactMethod: 'email'
    });
  };

  const handleContactChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    });
  };

  const filteredGames = selectedCategory === 'All' 
    ? games.filter(g => g.featured)
    : games.filter(game => game.category === selectedCategory);

  const filteredImages = selectedGalleryCategory === 'All' 
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedGalleryCategory);

  useEffect(() => {
    const handleScroll = () => {
      // Add scroll effect if needed
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo" onClick={() => scrollToSection('home')}>
            <i className="fas fa-gamepad logo-icon"></i>
            <span>NEXUS</span>GAMING
          </div>

          <div className="mobile-menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <i className="fas fa-times"></i> : <i className="fas fa-bars"></i>}
          </div>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.id} className="nav-item">
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${activePage === link.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="navbar-placeholder"></div>

      <main>
        {/* Hero Banner */}
        <section id="home" className="hero-banner">
          <div className="hero-content">
            <div className="hero-badge">Grand Opening!</div>
            <h1>NEXUS GAMING ZONE</h1>
            <p className="hero-subtitle">Las Vegas' Premier Esports & Gaming Center</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Gaming Stations</span>
              </div>
              <div className="stat">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Games Available</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Weekend Hours</span>
              </div>
            </div>
            <div className="hero-buttons">
              <button 
                className="cta-button primary large"
                onClick={() => scrollToSection('booking')}
              >
                Book Your Session <i className="fas fa-arrow-right button-icon"></i>
              </button>
              <button 
                className="cta-button secondary large"
                onClick={() => scrollToSection('events')}
              >
                View Events
              </button>
            </div>
          </div>
          <div className="hero-scroll-indicator">
            <span>Scroll to explore</span>
            <div className="scroll-arrow"></div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <h2>Why Choose Nexus Gaming?</h2>
              <p className="section-subtitle">Experience gaming like never before</p>
            </div>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Games Section */}
        <section id="games" className="games-section">
          <div className="container">
            <div className="section-header">
              <h2>Featured Games & Equipment</h2>
              <p className="section-subtitle">State-of-the-art gaming experiences</p>
            </div>
            
            <div className="games-filter">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="games-grid">
              {filteredGames.map(game => (
                <div key={game.id} className="game-card">
                  <div className="game-image">
                    <img src={`https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop&${game.id}`} alt={game.name} />
                    <span className="game-category">{game.category}</span>
                  </div>
                  <div className="game-content">
                    <h3>{game.name}</h3>
                    <p>{game.description}</p>
                    <button className="cta-button outline small">
                      Learn More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="events-section">
          <div className="container">
            <div className="section-header">
              <h2>Upcoming Events & Tournaments</h2>
              <p className="section-subtitle">Compete, watch, and connect with the gaming community</p>
            </div>
            
            <div className="events-grid">
              {events.map(event => {
                const eventDate = new Date(event.date);
                return (
                  <div key={event.id} className="event-card">
                    <div className="event-image">
                      <img src={`https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop&${event.id}`} alt={event.title} />
                      {event.featured && <span className="featured-badge">Featured</span>}
                    </div>
                    <div className="event-content">
                      <div className="event-date">
                        <span className="date-day">{eventDate.getDate()}</span>
                        <span className="date-month">{eventDate.toLocaleString('default', { month: 'short' })}</span>
                      </div>
                      <div className="event-details">
                        <h3>{event.title}</h3>
                        <p className="event-time">
                          <i className="far fa-clock"></i> {event.time} | <i className="fas fa-map-marker-alt"></i> {event.location}
                        </p>
                        <p className="event-description">{event.description}</p>
                        <button className="cta-button primary small">
                          Register Now
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="pricing-section">
          <div className="container">
            <div className="section-header">
              <h2>Membership Plans</h2>
              <p className="section-subtitle">Choose the perfect plan for your gaming needs</p>
            </div>
            
            <div className="pricing-grid">
              {pricingPlans.map(plan => (
                <div key={plan.id} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                  {plan.popular && <div className="popular-badge">Most Popular</div>}
                  <div className="pricing-header">
                    <h3>{plan.planName}</h3>
                    <div className="price">
                      <span className="amount">{plan.price}</span>
                      <span className="duration">/{plan.duration}</span>
                    </div>
                  </div>
                  <ul className="features-list">
                    {plan.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check"></i> {feature}
                      </li>
                    ))}
                  </ul>
                  <button 
                    className={`cta-button ${plan.popular ? 'primary' : 'outline'} medium full-width`}
                    onClick={() => scrollToSection('booking')}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <div className="container">
            <div className="section-header">
              <h2>What Gamers Say</h2>
              <p className="section-subtitle">Hear from our community of players</p>
            </div>
            
            <div className="testimonials-grid">
              {testimonials.map(testimonial => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-header">
                    <img src={`https://i.pravatar.cc/100?img=${testimonial.id}`} alt={testimonial.name} className="testimonial-avatar" />
                    <div className="testimonial-info">
                      <h4>{testimonial.name}</h4>
                      <p className="testimonial-role">{testimonial.role}</p>
                      <div className="rating">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i} 
                            className={`fas fa-star ${i < testimonial.rating ? 'filled' : ''}`}
                          ></i>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="testimonial-content">"{testimonial.content}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="gallery-section">
          <div className="container">
            <div className="section-header">
              <h2>Gallery</h2>
              <p className="section-subtitle">Take a look inside our gaming paradise</p>
            </div>
            
            <div className="gallery-filter">
              {galleryCategories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedGalleryCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedGalleryCategory(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
            
            <div className="gallery-grid">
              {filteredImages.map((image, index) => (
                <div key={index} className="gallery-item">
                  <img src={image.src} alt={image.alt} />
                  <div className="gallery-overlay">
                    <h4>{image.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about-section">
          <div className="container">
            <div className="section-header">
              <h2>About Nexus Gaming</h2>
              <p className="section-subtitle">The ultimate gaming destination in Las Vegas</p>
            </div>
            
            <div className="about-content">
              <div className="about-text">
                <h3>Welcome to the Future of Gaming</h3>
                <p>Founded by former professional gamers, Nexus Gaming Zone brings together cutting-edge technology, competitive esports, and an incredible community atmosphere.</p>
                <p>Our 10,000 sq ft facility features the latest gaming equipment, VR experiences, and tournament-grade setups for both casual players and professional competitors.</p>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-number">2019</span>
                    <span className="stat-label">Founded</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">50+</span>
                    <span className="stat-label">Gaming Stations</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">100+</span>
                    <span className="stat-label">Tournaments Hosted</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">5000+</span>
                    <span className="stat-label">Happy Gamers</span>
                  </div>
                </div>
              </div>
              <div className="about-image">
                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&h=400&fit=crop" alt="Nexus Gaming Facility" />
              </div>
            </div>

            <div className="team-section">
              <h3>Meet Our Team</h3>
              <div className="team-grid">
                {teamMembers.map(member => (
                  <div key={member.id} className="team-card">
                    <img src={`https://i.pravatar.cc/200?img=${member.id + 10}`} alt={member.name} className="team-photo" />
                    <h4>{member.name}</h4>
                    <p className="team-role">{member.role}</p>
                    <p className="team-bio">{member.bio}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="section-header">
              <h2>Contact Us</h2>
              <p className="section-subtitle">Get in touch with our team</p>
            </div>
            
            <div className="contact-content">
              <div className="contact-info">
                <div className="info-card">
                  <i className="fas fa-map-marker-alt"></i>
                  <h4>Visit Us</h4>
                  <p>123 Gaming Street<br />Las Vegas, NV 89101</p>
                </div>
                <div className="info-card">
                  <i className="fas fa-phone"></i>
                  <h4>Call Us</h4>
                  <p>(702) 555-1234<br />Mon-Sun: 12PM-12AM</p>
                </div>
                <div className="info-card">
                  <i className="fas fa-envelope"></i>
                  <h4>Email Us</h4>
                  <p>info@nexusgaming.com<br />Support: support@nexusgaming.com</p>
                </div>
                <div className="info-card">
                  <i className="fab fa-whatsapp"></i>
                  <h4>WhatsApp</h4>
                  <p>Chat with us instantly<br />Available 24/7</p>
                  <a href="https://wa.me/1234567890" className="whatsapp-link" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-whatsapp"></i> Start Chat
                  </a>
                </div>
              </div>
              
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={contactData.name}
                    onChange={handleContactChange}
                    required
                    placeholder="Your name"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={contactData.email}
                      onChange={handleContactChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={contactData.phone}
                      onChange={handleContactChange}
                      placeholder="(123) 456-7890"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Preferred Contact Method</label>
                  <div className="radio-group">
                    <label>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="email"
                        checked={contactData.contactMethod === 'email'}
                        onChange={handleContactChange}
                      />
                      Email
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="phone"
                        checked={contactData.contactMethod === 'phone'}
                        onChange={handleContactChange}
                      />
                      Phone
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="whatsapp"
                        checked={contactData.contactMethod === 'whatsapp'}
                        onChange={handleContactChange}
                      />
                      WhatsApp
                    </label>
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={contactData.message}
                    onChange={handleContactChange}
                    required
                    rows="5"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                
                <button type="submit" className="submit-button">
                  Send Message <i className="fas fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section id="booking" className="booking-section">
          <div className="container">
            <div className="section-header">
              <h2>Book Your Session</h2>
              <p className="section-subtitle">Reserve your spot at the ultimate gaming destination</p>
            </div>
            
            <div className="booking-content">
              {isSubmitted ? (
                <div className="confirmation-message">
                  <i className="fas fa-check-circle"></i>
                  <h3>Booking Confirmed!</h3>
                  <p>Thank you for your reservation. We've sent a confirmation to your email.</p>
                  <button onClick={() => setIsSubmitted(false)} className="new-booking-btn">
                    Make Another Booking
                  </button>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleBookingSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={bookingData.name}
                        onChange={handleBookingChange}
                        required
                        placeholder="Your name"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={bookingData.email}
                        onChange={handleBookingChange}
                        required
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Date *</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={bookingData.date}
                        onChange={handleBookingChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="time">Time Slot *</label>
                      <select
                        id="time"
                        name="time"
                        value={bookingData.time}
                        onChange={handleBookingChange}
                        required
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="players">Number of Players *</label>
                      <select
                        id="players"
                        name="players"
                        value={bookingData.players}
                        onChange={handleBookingChange}
                        required
                      >
                        {[1,2,3,4,5,6,7,8].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'player' : 'players'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Select Plan</label>
                    <div className="plan-options">
                      <label className={`plan-option ${bookingData.plan === 'hourly' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="plan"
                          value="hourly"
                          checked={bookingData.plan === 'hourly'}
                          onChange={handleBookingChange}
                        />
                        <div className="plan-content">
                          <h4>Hourly Pass</h4>
                          <p>$25/hour</p>
                        </div>
                      </label>
                      
                      <label className={`plan-option ${bookingData.plan === 'daily' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="plan"
                          value="daily"
                          checked={bookingData.plan === 'daily'}
                          onChange={handleBookingChange}
                        />
                        <div className="plan-content">
                          <h4>Daily Pass</h4>
                          <p>$60/day</p>
                          <span className="popular-tag">Most Popular</span>
                        </div>
                      </label>
                      
                      <label className={`plan-option ${bookingData.plan === 'weekly' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="plan"
                          value="weekly"
                          checked={bookingData.plan === 'weekly'}
                          onChange={handleBookingChange}
                        />
                        <div className="plan-content">
                          <h4>Weekly Membership</h4>
                          <p>$200/week</p>
                        </div>
                      </label>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="specialRequests">Special Requests</label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={bookingData.specialRequests}
                      onChange={handleBookingChange}
                      rows="3"
                      placeholder="Any special requests or accessibility needs?"
                    ></textarea>
                  </div>
                  
                  <div className="form-footer">
                    <p className="terms-notice">
                      By booking, you agree to our <a href="#">Terms of Service</a> and <a href="#">Cancellation Policy</a>.
                    </p>
                    <button type="submit" className="submit-button large">
                      Confirm Booking <i className="fas fa-calendar-check"></i>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">NEXUS<span>GAMING</span></h3>
            <p className="footer-description">
              Las Vegas' premier gaming destination for esports enthusiasts and casual gamers.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-icon" aria-label="Discord">
                <i className="fab fa-discord"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>
                <i className="fas fa-map-marker-alt contact-icon"></i>
                123 Gaming Street, Las Vegas, NV 89101
              </p>
              <p>
                <i className="fas fa-phone contact-icon"></i>
                (702) 555-1234
              </p>
              <p>
                <i className="fas fa-envelope contact-icon"></i>
                info@nexusgaming.com
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h4>Hours</h4>
            <div className="hours">
              <p>Mon-Thu: 12PM - 12AM</p>
              <p>Fri-Sat: 12PM - 2AM</p>
              <p>Sun: 12PM - 10PM</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nexus Gaming Zone. All rights reserved.</p>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/1234567890"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
        <span className="whatsapp-tooltip">Chat with us!</span>
      </a>
    </div>
  );
}

export default App;