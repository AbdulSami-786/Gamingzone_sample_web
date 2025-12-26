import React, { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activePage, setActivePage] = useState('home')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState('All')
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    players: '1',
    plan: 'hourly',
    specialRequests: '',
    gamePreference: '',
    duration: '1'
  })
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    contactMethod: 'email',
    inquiryType: 'general'
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [chatMessages, setChatMessages] = useState([])
  const [currentMessage, setCurrentMessage] = useState('')
  const [darkMode, setDarkMode] = useState(true)
  const chatRef = useRef(null)

  // Enhanced Data
  const games = [
    { id: 1, name: "Virtual Reality Arena", category: "VR", description: "Immersive VR experiences with state-of-the-art equipment", featured: true, price: "$15/30min", popularity: 95 },
    { id: 2, name: "Competitive PC Gaming", category: "PC", description: "High-end gaming PCs with RTX 4090, 240Hz monitors", featured: true, price: "$10/hour", popularity: 98 },
    { id: 3, name: "Console Lounge", category: "Console", description: "PS5, Xbox Series X, Nintendo Switch with 4K OLED TVs", featured: true, price: "$8/hour", popularity: 92 },
    { id: 4, name: "Classic Arcade", category: "Arcade", description: "Retro arcade cabinets from the 80s and 90s", featured: false, price: "$0.50/play", popularity: 88 },
    { id: 5, name: "Racing Simulators", category: "Simulator", description: "Professional racing simulators with force feedback wheels", featured: true, price: "$20/30min", popularity: 90 },
    { id: 6, name: "Fighting Game Station", category: "Console", description: "Dedicated fighting game setups with arcade sticks", featured: false, price: "$6/hour", popularity: 85 },
  ]

  const events = [
    { 
      id: 1, 
      title: "Weekly Fortnite Tournament", 
      date: "2024-12-28", 
      time: "19:00", 
      location: "Main Arena", 
      description: "Weekly competitive Fortnite tournament with $500 cash prize pool",
      featured: true, 
      entryFee: "$15",
      prizePool: "$500",
      registered: 42,
      capacity: 64,
      gameMode: "Battle Royale"
    },
    { 
      id: 2, 
      title: "Valorant Championship Series", 
      date: "2024-12-30", 
      time: "10:00", 
      location: "PC Gaming Hall", 
      description: "Monthly Valorant 5v5 tournament. Team registration required",
      featured: true, 
      entryFee: "$50 per team",
      prizePool: "$2000",
      registered: 20,
      capacity: 32,
      gameMode: "5v5 Competitive"
    },
    { 
      id: 3, 
      title: "VR Esports League Finals", 
      date: "2024-12-29", 
      time: "14:00", 
      location: "VR Arena", 
      description: "Season finals for our VR Esports League featuring Beat Saber",
      featured: true, 
      entryFee: "$10",
      prizePool: "$300",
      registered: 18,
      capacity: 24,
      gameMode: "VR Rhythm"
    },
    { 
      id: 4, 
      title: "New Year's Gaming Marathon", 
      date: "2024-12-31", 
      time: "20:00", 
      location: "Entire Facility", 
      description: "10-hour gaming marathon with food, drinks, special events",
      featured: true, 
      entryFee: "$40",
      prizePool: "Various prizes",
      registered: 56,
      capacity: 100,
      gameMode: "Multi-game"
    }
  ]

  const pricingPlans = [
    { 
      id: 1, 
      planName: "Hourly Pass", 
      price: "$25", 
      duration: "per hour", 
      features: ["Access to all gaming stations", "Basic headset included", "Free Wi-Fi", "Complimentary drink"],
      popular: false,
      bestFor: "Casual Gamers"
    },
    { 
      id: 2, 
      planName: "Daily Pass", 
      price: "$60", 
      duration: "full day", 
      features: ["Unlimited access for 8 hours", "Premium headset included", "Free Wi-Fi", "2 complimentary drinks", "10% discount on food"],
      popular: true,
      bestFor: "Enthusiasts"
    },
    { 
      id: 3, 
      planName: "Weekly Membership", 
      price: "$200", 
      duration: "per week", 
      features: ["Unlimited access for 7 days", "Premium headset included", "20% discount on food", "Tournament registration priority", "Free coaching session"],
      popular: false,
      bestFor: "Regular Players"
    },
    { 
      id: 4, 
      planName: "Elite Membership", 
      price: "$500", 
      duration: "per month", 
      features: ["Unlimited access 24/7", "Premium gaming gear provided", "30% discount on food", "Free tournament entries", "VIP lounge access"],
      popular: false,
      bestFor: "Professional Gamers"
    }
  ]

  const testimonials = [
    { 
      id: 1, 
      name: "Alex Johnson", 
      role: "Professional Gamer", 
      content: "The best gaming facility I've ever been to. The equipment is top-notch and the atmosphere is electric during tournaments!", 
      rating: 5, 
      image: "https://i.pravatar.cc/150?img=1"
    },
    { 
      id: 2, 
      name: "Sarah Miller", 
      role: "VR Enthusiast", 
      content: "The VR arena is incredible! I've tried VR in many places but Nexus has the latest equipment and the cleanest setup.", 
      rating: 5, 
      image: "https://i.pravatar.cc/150?img=5"
    },
    { 
      id: 3, 
      name: "Mike Rodriguez", 
      role: "Weekend Warrior", 
      content: "Perfect spot for hanging out with friends. Great selection of games, friendly staff, and reasonable prices.", 
      rating: 4, 
      image: "https://i.pravatar.cc/150?img=8"
    }
  ]

  const teamMembers = [
    { 
      id: 1, 
      name: "Marcus Lee", 
      role: "Founder & CEO", 
      bio: "Former professional esports player with 10+ years in the gaming industry", 
      specialty: "Strategy & Operations"
    },
    { 
      id: 2, 
      name: "Taylor Brooks", 
      role: "Head of Events", 
      bio: "Event coordinator specializing in gaming tournaments and community building", 
      specialty: "Event Management"
    },
    { 
      id: 3, 
      name: "Jordan Smith", 
      role: "Tech Manager", 
      bio: "Hardware specialist ensuring all equipment runs at peak performance", 
      specialty: "Hardware & Tech"
    },
    { 
      id: 4, 
      name: "Riley Davis", 
      role: "Community Manager", 
      bio: "Dedicated to creating an inclusive and welcoming gaming community", 
      specialty: "Community Engagement"
    }
  ]

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop", alt: "Gaming Arena", title: "Main Gaming Arena", category: "facility" },
    { src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop", alt: "VR Zone", title: "VR Gaming Zone", category: "vr" },
    { src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop", alt: "Tournament", title: "Tournament Finals", category: "events" },
    { src: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=600&h=400&fit=crop", alt: "PC Setup", title: "Professional Gaming PCs", category: "pc" },
    { src: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?w=600&h=400&fit=crop", alt: "Lounge", title: "Player Lounge", category: "facility" },
    { src: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&h=400&fit=crop", alt: "Console Area", title: "Console Gaming", category: "console" },
  ]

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
      icon: <i className="fas fa-wifi"></i>,
      title: "High-Speed Internet",
      description: "Gigabit fiber internet with low latency"
    }
  ]

  const categories = ['All', 'PC', 'Console', 'VR', 'Arcade', 'Simulator']
  const galleryCategories = ['All', 'facility', 'vr', 'pc', 'console', 'arcade', 'simulator', 'events']
  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
    '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM',
    '8:00 PM', '9:00 PM', '10:00 PM'
  ]

  const inquiryTypes = [
    'General Inquiry',
    'Event Booking',
    'Corporate Event',
    'Birthday Party',
    'Tournament Registration'
  ]

  const navLinks = [
    { id: 'home', label: 'Home', icon: 'fas fa-home' },
    { id: 'games', label: 'Games', icon: 'fas fa-gamepad' },
    { id: 'events', label: 'Events', icon: 'fas fa-calendar-alt' },
    { id: 'pricing', label: 'Pricing', icon: 'fas fa-tag' },
    { id: 'gallery', label: 'Gallery', icon: 'fas fa-images' },
    { id: 'booking', label: 'Book Now', icon: 'fas fa-calendar-check' },
    { id: 'contact', label: 'Contact', icon: 'fas fa-envelope' },
  ]

  const socialLinks = [
    { icon: 'fab fa-twitch', url: '#', label: 'Twitch' },
    { icon: 'fab fa-discord', url: '#', label: 'Discord' },
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' },
    { icon: 'fab fa-instagram', url: '#', label: 'Instagram' },
    { icon: 'fab fa-youtube', url: '#', label: 'YouTube' },
    { icon: 'fab fa-tiktok', url: '#', label: 'TikTok' }
  ]

  const scrollToSection = (sectionId) => {
    setActivePage(sectionId)
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const offset = 80
        const elementPosition = element.offsetTop - offset
        window.scrollTo({ top: elementPosition, behavior: 'smooth' })
      }
    }
    setIsMenuOpen(false)
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    
    // Prepare WhatsApp message
    const message = `New Booking Request:
Name: ${bookingData.name}
Email: ${bookingData.email}
Date: ${bookingData.date}
Time: ${bookingData.time}
Players: ${bookingData.players}
Plan: ${bookingData.plan}
Duration: ${bookingData.duration} hour(s)
Game Preference: ${bookingData.gamePreference}
Special Requests: ${bookingData.specialRequests}`
    
    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/1234567890?text=${encodedMessage}`
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank')
    
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setBookingData({
        name: '',
        email: '',
        date: '',
        time: '',
        players: '1',
        plan: 'hourly',
        specialRequests: '',
        gamePreference: '',
        duration: '1'
      })
    }, 3000)
  }

  const handleBookingChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    })
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    
    // Prepare WhatsApp message
    const message = `New Contact Inquiry:
Name: ${contactData.name}
Email: ${contactData.email}
Phone: ${contactData.phone}
Inquiry Type: ${contactData.inquiryType}
Contact Method: ${contactData.contactMethod}
Message: ${contactData.message}`
    
    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/1234567890?text=${encodedMessage}`
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank')
    
    alert('Thank you for your message! We will get back to you soon.')
    setContactData({
      name: '',
      email: '',
      phone: '',
      message: '',
      contactMethod: 'email',
      inquiryType: 'general'
    })
  }

  const handleContactChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    })
  }

  const toggleChat = () => {
    setShowChat(!showChat)
    if (!showChat) {
      setChatMessages([
        { id: 1, text: "Hello! Welcome to Nexus Gaming Zone! How can I help you today?", sender: 'bot', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ])
    }
  }

  const sendChatMessage = () => {
    if (!currentMessage.trim()) return
    
    const newMessage = {
      id: chatMessages.length + 1,
      text: currentMessage,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    
    setChatMessages([...chatMessages, newMessage])
    setCurrentMessage('')
    
    // Simulate bot response
    setTimeout(() => {
      const responses = [
        "Thanks for your message! How can I assist you with booking or information?",
        "Great question! Would you like to know about our gaming stations or upcoming events?",
        "I can help you with booking, pricing, or any other questions about Nexus Gaming!",
        "Feel free to ask me anything about our facilities, games, or events!"
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      
      const botMessage = {
        id: chatMessages.length + 2,
        text: randomResponse,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      
      setChatMessages(prev => [...prev, botMessage])
    }, 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendChatMessage()
    }
  }

  const quickActions = [
    { text: "Book a station", action: () => scrollToSection('booking') },
    { text: "View prices", action: () => scrollToSection('pricing') },
    { text: "See events", action: () => scrollToSection('events') },
    { text: "Contact support", action: () => scrollToSection('contact') }
  ]

  const filteredGames = selectedCategory === 'All' 
    ? games.filter(g => g.featured)
    : games.filter(game => game.category === selectedCategory)

  const filteredImages = selectedGalleryCategory === 'All' 
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedGalleryCategory)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.setAttribute('data-theme', darkMode ? 'light' : 'dark')
  }

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [chatMessages])

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar')
      if (window.scrollY > 50) {
        navbar?.classList.add('scrolled')
      } else {
        navbar?.classList.remove('scrolled')
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Stats Counter Component
  const StatsCounter = () => {
    const [stats, setStats] = useState({
      players: 0,
      tournaments: 0,
      hours: 0,
      stations: 0
    })

    useEffect(() => {
      const targetStats = {
        players: 5000,
        tournaments: 120,
        hours: 100000,
        stations: 50
      }

      const duration = 2000
      const steps = 60
      const increment = targetStats.players / steps
      let current = { ...stats }

      const timer = setInterval(() => {
        current = {
          players: Math.min(Math.floor(current.players + increment), targetStats.players),
          tournaments: Math.min(Math.floor(current.tournaments + (targetStats.tournaments / steps)), targetStats.tournaments),
          hours: Math.min(Math.floor(current.hours + (targetStats.hours / steps)), targetStats.hours),
          stations: Math.min(Math.floor(current.stations + (targetStats.stations / steps)), targetStats.stations)
        }
        setStats(current)
      }, duration / steps)

      return () => clearInterval(timer)
    }, [])

    return (
      <div className="stats-counter">
        <div className="stat-item">
          <div className="stat-number">{stats.players.toLocaleString()}+</div>
          <div className="stat-label">Happy Players</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{stats.tournaments}</div>
          <div className="stat-label">Tournaments Hosted</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{stats.hours.toLocaleString()}+</div>
          <div className="stat-label">Gaming Hours</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{stats.stations}</div>
          <div className="stat-label">Gaming Stations</div>
        </div>
      </div>
    )
  }

  const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null)
    
    const faqs = [
      {
        question: "What are your opening hours?",
        answer: "We're open Mon-Thu: 12PM - 12AM, Fri-Sat: 12PM - 2AM, Sun: 12PM - 10PM."
      },
      {
        question: "Do I need to book in advance?",
        answer: "While walk-ins are welcome, we recommend booking in advance, especially during weekends and peak hours."
      },
      {
        question: "What's the minimum age requirement?",
        answer: "All ages are welcome! However, players under 16 must be accompanied by an adult after 8PM."
      },
      {
        question: "Can I bring my own peripherals?",
        answer: "Absolutely! You're welcome to bring your own keyboard, mouse, headset, or controller."
      },
      {
        question: "Do you offer group discounts?",
        answer: "Yes! Groups of 6+ get 15% discount, and groups of 10+ get 25% discount."
      },
      {
        question: "What safety measures are in place?",
        answer: "We follow strict safety protocols including regular sanitization and social distancing."
      }
    ]
    
    return (
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Find answers to common questions</p>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openIndex === index ? 'open' : ''}`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="faq-question">
                  <h4>{faq.question}</h4>
                  <i className={`fas fa-chevron-${openIndex === index ? 'up' : 'down'}`}></i>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <div className={`App ${darkMode ? 'dark' : 'light'}`}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container container">
          <div className="navbar-logo" onClick={() => scrollToSection('home')}>
            <i className="fas fa-gamepad logo-icon"></i>
            <span className="logo-text">NEXUS</span>
            <span className="logo-subtext">GAMING</span>
          </div>

          <div className="nav-menu-desktop">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activePage === link.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.id)
                }}
              >
                <i className={link.icon}></i> {link.label}
              </a>
            ))}
          </div>

          <div className="navbar-actions">
            <button className="theme-toggle" onClick={toggleDarkMode}>
              <i className={`fas fa-${darkMode ? 'sun' : 'moon'}`}></i>
            </button>
            <button className="whatsapp-btn mobile-only-w" onClick={() => window.open('https://wa.me/1234567890', '_blank')}>
              <i className="fab fa-whatsapp"></i>
            </button>
            <div className="mobile-menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <i className="fas fa-times"></i> : <i className="fas fa-bars"></i>}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`mobile-nav-link ${activePage === link.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(link.id)
                setIsMenuOpen(false)
              }}
            >
              <i className={link.icon}></i> {link.label}
            </a>
          ))}
          <div className="mobile-social">
            {socialLinks.map((social, index) => (
              <a key={index} href={social.url} className="social-icon" target="_blank" rel="noopener noreferrer">
                <i className={social.icon}></i>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="navbar-placeholder"></div>

      <main>
        {/* Hero Banner */}
        <section id="home" className="hero-banner">
          <div className="hero-overlay"></div>
          <div className="hero-content container">
            <div className="hero-badge">
              <span className="badge-text">GRAND OPENING!</span>
              <span className="badge-subtext">50% OFF First Visit</span>
            </div>
            <h1 className="hero-title">
              <span className="title-gradient">NEXUS GAMING ZONE</span>
            </h1>
            <p className="hero-subtitle">Las Vegas' Premier Esports & Gaming Center</p>
            <p className="hero-description">Experience cutting-edge gaming technology, competitive esports tournaments, and an unforgettable gaming community</p>
            
            <StatsCounter />
            
            <div className="hero-buttons">
              <button 
                className="cta-button primary large"
                onClick={() => scrollToSection('booking')}
              >
                <i className="fas fa-calendar-check"></i> Book Now
              </button>
              <button 
                className="cta-button secondary large"
                onClick={() => scrollToSection('events')}
              >
                <i className="fas fa-trophy"></i> View Tournaments
              </button>
              <button 
                className="cta-button outline large"
                onClick={() => window.open('https://wa.me/1234567890', '_blank')}
              >
                <i className="fab fa-whatsapp"></i> WhatsApp
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Why Gamers Love Nexus</h2>
              <p className="section-subtitle">Premium gaming experience like no other</p>
            </div>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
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
              <h2 className="section-title">Our Gaming Stations</h2>
              <p className="section-subtitle">Choose from our wide variety of gaming experiences</p>
            </div>
            
            <div className="games-filter">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  <i className={`fas fa-${category === 'PC' ? 'desktop' : category === 'VR' ? 'vr-cardboard' : category === 'Console' ? 'gamepad' : category === 'Arcade' ? 'coins' : 'car'}`}></i>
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
                    <span className="game-price">{game.price}</span>
                    {game.featured && <span className="featured-badge">Featured</span>}
                  </div>
                  <div className="game-content">
                    <h3>{game.name}</h3>
                    <p>{game.description}</p>
                    <div className="game-actions">
                      <button 
                        className="cta-button primary small"
                        onClick={() => {
                          setBookingData({...bookingData, gamePreference: game.name})
                          scrollToSection('booking')
                        }}
                      >
                        <i className="fas fa-calendar"></i> Book Now
                      </button>
                    </div>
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
              <h2 className="section-title">Upcoming Events & Tournaments</h2>
              <p className="section-subtitle">Compete, watch, and connect with the gaming community</p>
            </div>
            
            <div className="events-grid">
              {events.map(event => {
                const eventDate = new Date(event.date)
                const daysUntil = Math.ceil((eventDate - new Date()) / (1000 * 60 * 60 * 24))
                
                return (
                  <div key={event.id} className="event-card">
                    <div className="event-image">
                      <img src={`https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop&${event.id}`} alt={event.title} />
                      {event.featured && <span className="featured-badge">FEATURED</span>}
                    </div>
                    <div className="event-content">
                      <div className="event-date">
                        <span className="date-day">{eventDate.getDate()}</span>
                        <span className="date-month">{eventDate.toLocaleString('default', { month: 'short' })}</span>
                      </div>
                      <div className="event-details">
                        <h3>{event.title}</h3>
                        <p className="event-meta">
                          <i className="far fa-clock"></i> {event.time} | 
                          <i className="fas fa-map-marker-alt"></i> {event.location}
                        </p>
                        <p className="event-description">{event.description}</p>
                        <div className="event-stats">
                          <div className="stat">
                            <span className="stat-label">Entry</span>
                            <span className="stat-value">{event.entryFee}</span>
                          </div>
                          <div className="stat">
                            <span className="stat-label">Prize</span>
                            <span className="stat-value">{event.prizePool}</span>
                          </div>
                          <div className="stat">
                            <span className="stat-label">Spots</span>
                            <span className="stat-value">{event.registered}/{event.capacity}</span>
                          </div>
                        </div>
                        <div className="event-actions">
                          {/* <button className="cta-button primary small">
                            <i className="fas fa-ticket-alt"></i> Register
                          </button> */}
                          {/* <button 
                            className="whatsapp-btn small"
                            onClick={() => window.open(`https://wa.me/1234567890?text=I want to register for ${event.title}`, '_blank')}
                          > */}
                            <i onClick={() => window.open(`https://wa.me/1234567890?text=I want to register for ${event.title}`, '_blank')}
                             className="fab fa-whatsapp whatsapp-btn small"></i> 
                          {/* </button> */}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="pricing-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Membership Plans</h2>
              <p className="section-subtitle">Choose the perfect plan for your gaming needs</p>
            </div>
            
            <div className="pricing-grid">
              {pricingPlans.map(plan => (
                <div key={plan.id} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                  {plan.popular && <div className="popular-badge">MOST POPULAR</div>}
                  <div className="pricing-header">
                    <h3>{plan.planName}</h3>
                    <div className="price">
                      <span className="amount">{plan.price}</span>
                      <span className="duration">/{plan.duration}</span>
                    </div>
                    <div className="best-for">
                      <i className="fas fa-user"></i> Best for: {plan.bestFor}
                    </div>
                  </div>
                  <ul className="features-list">
                    {plan.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check"></i> {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="pricing-actions">
                    <button 
                      className="cta-button primary medium"
                      onClick={() => scrollToSection('booking')}
                    >
                      <i className="fas fa-shopping-cart"></i> Choose Plan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">What Our Gamers Say</h2>
              <p className="section-subtitle">Real reviews from our gaming community</p>
            </div>
            
            <div className="testimonials-grid">
              {testimonials.map(testimonial => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-header">
                    <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
                    <div className="testimonial-info">
                      <h4>{testimonial.name}</h4>
                      <p className="testimonial-role">{testimonial.role}</p>
                    </div>
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i} 
                          className={`fas fa-star ${i < testimonial.rating ? 'filled' : ''}`}
                        ></i>
                      ))}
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
              <h2 className="section-title">Gallery</h2>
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

        {/* FAQ Section */}
        <FAQSection />

        {/* Booking Section */}
        <section id="booking" className="booking-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Book Your Session</h2>
              <p className="section-subtitle">Reserve your spot at the ultimate gaming destination</p>
            </div>
            
            <div className="booking-content">
              {isSubmitted ? (
                <div className="confirmation-message">
                  <div className="confirmation-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <h3>Booking Confirmed!</h3>
                  <p>Thank you for your reservation. We've sent a confirmation to your email and opened WhatsApp for further communication.</p>
                  <button onClick={() => setIsSubmitted(false)} className="new-booking-btn">
                    <i className="fas fa-plus"></i> Make Another Booking
                  </button>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleBookingSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">
                        <i className="fas fa-user"></i> Full Name *
                      </label>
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
                      <label htmlFor="email">
                        <i className="fas fa-envelope"></i> Email *
                      </label>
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
                      <label htmlFor="date">
                        <i className="fas fa-calendar"></i> Date *
                      </label>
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
                      <label htmlFor="time">
                        <i className="fas fa-clock"></i> Time Slot *
                      </label>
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
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="players">
                        <i className="fas fa-users"></i> Players *
                      </label>
                      <select
                        id="players"
                        name="players"
                        value={bookingData.players}
                        onChange={handleBookingChange}
                        required
                      >
                        {[1,2,3,4,5,6].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'player' : 'players'}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="duration">
                        <i className="fas fa-hourglass-half"></i> Duration *
                      </label>
                      <select
                        id="duration"
                        name="duration"
                        value={bookingData.duration}
                        onChange={handleBookingChange}
                        required
                      >
                        {[1,2,3,4].map(num => (
                          <option key={num} value={num}>{num} hour{num > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="gamePreference">
                      <i className="fas fa-gamepad"></i> Game Preference
                    </label>
                    <select
                      id="gamePreference"
                      name="gamePreference"
                      value={bookingData.gamePreference}
                      onChange={handleBookingChange}
                    >
                      <option value="">Any game</option>
                      {games.map(game => (
                        <option key={game.id} value={game.name}>{game.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Select Plan</label>
                    <div className="plan-options">
                      {pricingPlans.map(plan => (
                        <label 
                          key={plan.id} 
                          className={`plan-option ${bookingData.plan === plan.planName.toLowerCase().replace(' ', '') ? 'selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="plan"
                            value={plan.planName.toLowerCase().replace(' ', '')}
                            checked={bookingData.plan === plan.planName.toLowerCase().replace(' ', '')}
                            onChange={handleBookingChange}
                          />
                          <div className="plan-content">
                            <h4>{plan.planName}</h4>
                            <p className="plan-price">{plan.price}</p>
                            {plan.popular && <span className="popular-tag">Popular</span>}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="specialRequests">
                      <i className="fas fa-edit"></i> Special Requests
                    </label>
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
                    <div className="form-actions">
                      <button type="submit" className="submit-button large">
                        <i className="fas fa-calendar-check"></i> Confirm Booking
                      </button>
                      <button 
                        type="button" 
                        className="whatsapp-button large"
                        onClick={() => {
                          const plan = pricingPlans.find(p => p.planName.toLowerCase().replace(' ', '') === bookingData.plan)
                          const message = `Booking Request:
Date: ${bookingData.date}
Time: ${bookingData.time}
Players: ${bookingData.players}
Duration: ${bookingData.duration} hours
Plan: ${plan?.planName}
Game: ${bookingData.gamePreference}`
                          window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank')
                        }}
                      >
                        <i className="fab fa-whatsapp"></i> Book via WhatsApp
                      </button>
                    </div>
                    
                    <p className="terms-notice">
                      <i className="fas fa-shield-alt"></i> By booking, you agree to our <a href="#">Terms of Service</a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Contact Us</h2>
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
                </div>
              </div>
              
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">
                    <i className="fas fa-user"></i> Full Name *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={contactData.name}
                    onChange={handleContactChange}
                    required
                    placeholder="Your name"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-email">
                      <i className="fas fa-envelope"></i> Email *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={contactData.email}
                      onChange={handleContactChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="contact-phone">
                      <i className="fas fa-phone"></i> Phone
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={contactData.phone}
                      onChange={handleContactChange}
                      placeholder="(123) 456-7890"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>
                    <i className="fas fa-question-circle"></i> Inquiry Type
                  </label>
                  <select
                    name="inquiryType"
                    value={contactData.inquiryType}
                    onChange={handleContactChange}
                  >
                    {inquiryTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="contact-message">
                    <i className="fas fa-edit"></i> Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={contactData.message}
                    onChange={handleContactChange}
                    required
                    rows="5"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="submit-button">
                    <i className="fas fa-paper-plane"></i> Send Message
                  </button>
                  <button 
                    type="button" 
                    className="whatsapp-button"
                    onClick={() => {
                      const message = `Contact Inquiry:
Name: ${contactData.name}
Email: ${contactData.email}
Phone: ${contactData.phone}
Message: ${contactData.message}`
                      window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank')
                    }}
                  >
                    <i className="fab fa-whatsapp"></i> WhatsApp
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3 className="footer-logo">
                  <i className="fas fa-gamepad"></i>
                  <span>NEXUS</span>GAMING
                </h3>
                <p className="footer-description">
                  Las Vegas' premier gaming destination for esports enthusiasts and casual gamers.
                </p>
                <div className="footer-social">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="social-icon"
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className={social.icon}></i>
                    </a>
                  ))}
                </div>
              </div>

              <div className="footer-section">
                <h4>Quick Links</h4>
                <ul className="footer-links">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <a href={`#${link.id}`} onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(link.id)
                      }}>
                        <i className={link.icon}></i> {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-section">
                <h4>Contact Info</h4>
                <div className="contact-info">
                  <p>
                    <i className="fas fa-map-marker-alt contact-icon"></i>
                    <span>123 Gaming Street, Las Vegas, NV 89101</span>
                  </p>
                  <p>
                    <i className="fas fa-phone contact-icon"></i>
                    <span>(702) 555-1234</span>
                  </p>
                  <p>
                    <i className="fas fa-envelope contact-icon"></i>
                    <span>info@nexusgaming.com</span>
                  </p>
                </div>
              </div>

              <div className="footer-section">
                <h4>Newsletter</h4>
                <div className="newsletter">
                  <p>Subscribe for special offers and gaming news</p>
                  <form className="newsletter-form">
                    <input type="email" placeholder="Your email" />
                    <button type="submit">
                      <i className="fas fa-paper-plane"></i>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p>&copy; {new Date().getFullYear()} Nexus Gaming Zone. All rights reserved.</p>
            <div className="footer-links-bottom">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fab-container">
        <button className="fab chat-fab" onClick={toggleChat}>
          <i className="fas fa-comment"></i>
        </button>
        <button className="fab scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <i className="fas fa-arrow-up"></i>
        </button>
      </div>

      {/* Live Chat Widget */}
      {showChat && (
        <div className="chat-widget">
          <div className="chat-header">
            <div className="chat-title">
              <i className="fas fa-comments"></i>
              <h4>Nexus Gaming Support</h4>
              <span className="chat-status online">
                <i className="fas fa-circle"></i> Online
              </span>
            </div>
            <button className="chat-close" onClick={toggleChat}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="chat-body" ref={chatRef}>
            {chatMessages.map(msg => (
              <div key={msg.id} className={`chat-message ${msg.sender}`}>
                <div className="message-content">
                  <p>{msg.text}</p>
                  <span className="message-time">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="chat-quick-actions">
            {quickActions.map((action, index) => (
              <button key={index} className="quick-action" onClick={action.action}>
                {action.text}
              </button>
            ))}
          </div>
          
          <div className="chat-input">
            <textarea
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows="1"
            />
            <button className="send-button" onClick={sendChatMessage}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App