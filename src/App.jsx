import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

const assets = '/assets'

const destinations = [
  {
    name: 'Zanzibar',
    eyebrow: 'Tropical escape',
    text: 'Turquoise water, spice markets and white sand beaches. A warm island experience made beautifully simple.',
    image: `${assets}/imgi_11_IMG-20261202-WA0020-Tt2yBvL0DvcbV-jDCI5NUQ.jpg`,
  },
  {
    name: 'Ghana',
    eyebrow: 'Culture & heritage',
    text: 'From Accra to Cape Coast, discover bold cuisine, historic landmarks and welcoming people.',
    image: `${assets}/imgi_12_IMG-20261202-WA0024-mbSHMK3P-qoVm_KPvh_6BA.jpg`,
  },
  {
    name: 'Rwanda',
    eyebrow: 'Nature & discovery',
    text: 'Meet Kigali, the land of a thousand hills, and experience Rwanda through thoughtful local journeys.',
    image: `${assets}/imgi_13_IMG-20261202-WA0022-_YYvDh01TF0E-gsFEUizQQ.jpg`,
  },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const pages = {
      '/': ['Rose Island Travel | Personalised Trips and Travel Services', 'Personalised travel experiences, memorable destinations and complete support with flights, hotels, visas and tours.'],
      '/destinations': ['Destinations | Rose Island Travel', 'Explore Rose Island Travel destinations including Zanzibar, Ghana and Rwanda.'],
      '/about': ['About Us | Rose Island Travel', 'Learn about Rose Island Travel and our personal approach to planning memorable journeys.'],
      '/services': ['Travel Services | Rose Island Travel', 'Explore flight, hotel, visa, tour and airport transfer services from Rose Island Travel.'],
      '/contact': ['Contact Rose Island Travel', 'Contact Rose Island Travel to plan flights, visas, hotels, tours and personalised holidays.'],
      '/plan-trip': ['Plan Your Trip | Rose Island Travel', 'Share your travel plans and let Rose Island Travel arrange a personalised itinerary.'],
      '/terms': ['Terms & Conditions | Rose Island Travel', 'Read the terms and conditions for Rose Island Travel website and travel services.'],
      '/privacy-policy': ['Privacy Policy | Rose Island Travel', 'Learn how Rose Island Travel collects, uses and protects personal information.'],
    }
    const [title, description] = pages[pathname] || pages['/']
    document.title = title

    let descriptionMeta = document.querySelector('meta[name="description"]')
    if (descriptionMeta) descriptionMeta.setAttribute('content', description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `https://roseislandtravel.com${pathname}`)
  }, [pathname])

  return null
}

function Logo() {
  return (
    <NavLink className="logo" to="/" aria-label="Rose Island Travel home">
      <img src="/assets/rose-island-travel-logo.png" alt="Rose Island Travel" />
    </NavLink>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="header-inner">
        <Logo />
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          <span />
          <span />
        </button>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/destinations" onClick={close}>Destinations</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/services" onClick={close}>Services</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
          <NavLink className="nav-cta" to="/plan-trip" onClick={close}>Plan trip</NavLink>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Logo />
          <p>Personalised journeys, unforgettable memories and travel planned around you.</p>
          <div className="social-links" aria-label="Social media">
            <a
              href="https://www.instagram.com/roseislandtravel"
              target="_blank"
              rel="noreferrer"
              aria-label="Rose Island Travel on Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/roseislandweb/"
              target="_blank"
              rel="noreferrer"
              aria-label="Rose Island Travel on Facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.8 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.7v3h2.7v8h3.4Z" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <NavLink to="/destinations">Destinations</NavLink>
          <NavLink to="/services">Our services</NavLink>
          <NavLink to="/about">About us</NavLink>
          <NavLink to="/terms">Terms & conditions</NavLink>
          <NavLink to="/privacy-policy">Privacy policy</NavLink>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="tel:+2348101403008">+234 810 140 3008</a>
          <a href="mailto:admin@roseislandtravel.com">admin@roseislandtravel.com</a>
          <span>Ibadan, Oyo State, Nigeria</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Rose Island Travel</span>
        <span>
          Built by{' '}
          <a href="https://tomladsolutions.com" target="_blank" rel="noreferrer">
            Tomlad Solutions
          </a>
        </span>
      </div>
    </footer>
  )
}

function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero" style={{ '--hero-image': `url(${image})` }}>
      <div className="page-hero-shade" />
      <div className="container page-hero-content">
        <p className="eyebrow light">{eyebrow}</p>
        <h1>{title}</h1>
        {text && <p className="page-hero-text">{text}</p>}
      </div>
    </section>
  )
}

function Home() {
  return (
    <>
      <main>
        <section className="home-hero">
          <img src={`${assets}/imgi_24_file_000000009074824690f5e27fbc2295e7-72ixuyl4Txpd2giU8ctu8w.png`} alt="Rose Island Travel office" />
          <div className="home-hero-overlay" />
          <div className="container home-hero-content">
            <p className="eyebrow light">The world is waiting</p>
            <h1>Your next story<br />starts here.</h1>
            <p>Personalised travel experiences, memorable destinations and expert support — all within your budget.</p>
            <div className="hero-actions">
              <NavLink className="button primary" to="/destinations">Explore destinations</NavLink>
              <NavLink className="button ghost" to="/plan-trip">Plan trip</NavLink>
            </div>
          </div>
        </section>

        <section className="intro section">
          <div className="container intro-grid">
            <div>
              <p className="eyebrow">About Rose Island</p>
              <h2>Travel made personal, smooth and memorable.</h2>
            </div>
            <div className="intro-copy">
              <p>We specialise in creating rewarding travel experiences tailored to your interests, budget and pace. From visas and flights to tours and accommodation, every detail is handled with care.</p>
              <NavLink className="text-link" to="/about">Discover our story <span>→</span></NavLink>
            </div>
          </div>
        </section>

        <section className="destinations section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Handpicked escapes</p>
                <h2>Where do you want to go?</h2>
              </div>
              <NavLink className="text-link" to="/destinations">View all destinations <span>→</span></NavLink>
            </div>
            <div className="destination-grid">
              {destinations.map((item) => (
                <NavLink className="destination-card" to="/destinations" key={item.name}>
                  <img src={item.image} alt={item.name} />
                  <div className="destination-card-shade" />
                  <div>
                    <p>{item.eyebrow}</p>
                    <h3>{item.name}</h3>
                  </div>
                  <span className="round-arrow">↗</span>
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        <section className="packages section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Signature journeys</p>
                <h2>Trips worth leaving for.</h2>
              </div>
              <NavLink className="text-link" to="/contact">Ask for availability <span>→</span></NavLink>
            </div>
            <div className="package-grid">
              <article className="package-card">
                <img src={`${assets}/imgi_11_IMG-20261202-WA0020-Tt2yBvL0DvcbV-jDCI5NUQ.jpg`} alt="Dar es Salaam and Zanzibar February experience" />
                <div className="package-card-copy">
                  <p className="eyebrow">February 2027</p>
                  <h3>Dar es Salaam & Zanzibar</h3>
                  <p>From Lagos · 10–16 February · Flights, hotel, breakfast, visa, transfers, insurance and activities.</p>
                  <NavLink className="text-link" to="/contact">View trip <span>→</span></NavLink>
                </div>
              </article>
              <article className="package-card">
                <img src={`${assets}/imgi_7_IMG-20261202-WA0021-YwVhyb5Vl0kCoMe5QDW87g.jpg`} alt="Benin Republic Valentine road trip" />
                <div className="package-card-copy">
                  <p className="eyebrow">Valentine’s escape</p>
                  <h3>Benin Republic Road Trip</h3>
                  <p>12–15 February 2027 · Cotonou, Ouidah, the Amazon Statue, beaches and cultural experiences.</p>
                  <NavLink className="text-link" to="/contact">View trip <span>→</span></NavLink>
                </div>
              </article>
              <article className="package-card">
                <img src={`${assets}/imgi_13_IMG-20261202-WA0022-_YYvDh01TF0E-gsFEUizQQ.jpg`} alt="Kigali Rwanda tour" />
                <div className="package-card-copy">
                  <p className="eyebrow">January 2027</p>
                  <h3>Kigali, Rwanda</h3>
                  <p>14–19 January · Flights, hotel, breakfast, airport transfer, ground transport and guided activities.</p>
                  <NavLink className="text-link" to="/contact">View trip <span>→</span></NavLink>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="service-banner section">
          <div className="container service-banner-grid">
            <div className="service-banner-image">
              <img src={`${assets}/imgi_23_scenic-view-of-an-airplane-wing-flying-high-above-the-clouds-on-a-clear-day-PFeXf4yUq2TSRZoaCx3qjg.jpg`} alt="View from an aeroplane" />
              <div className="image-caption">Expert support, from takeoff to touchdown</div>
            </div>
            <div className="service-banner-copy">
              <p className="eyebrow">Everything in one place</p>
              <h2>Less planning.<br />More exploring.</h2>
              <div className="service-list">
                <span>01. Flight bookings</span>
                <span>02. Visa assistance</span>
                <span>03. Hotels & tours</span>
                <span>04. Airport transfers</span>
              </div>
              <NavLink className="button dark" to="/services">See our services</NavLink>
            </div>
          </div>
        </section>

        <section className="testimonial section">
          <div className="container testimonial-inner">
            <p className="quote-mark">“</p>
            <blockquote>My journey was seamless from the start. Rose Island Travel handled every detail and made my dream trip feel completely effortless.</blockquote>
            <p className="testimonial-author">— Victor Adeyemi, Ghana & Zanzibar traveller</p>
          </div>
        </section>

        <section className="cta-band">
          <div className="container cta-inner">
            <div>
              <p className="eyebrow light">Ready when you are</p>
              <h2>Let’s plan something unforgettable.</h2>
            </div>
            <NavLink className="button warm" to="/plan-trip">Start planning</NavLink>
          </div>
        </section>
      </main>
    </>
  )
}

function Destinations() {
  return (
    <main>
      <PageHero eyebrow="Discover the world" title="Destinations" text="Choose a place that inspires you. We’ll shape the journey around you." image={`${assets}/imgi_23_scenic-view-of-an-airplane-wing-flying-high-above-the-clouds-on-a-clear-day-PFeXf4yUq2TSRZoaCx3qjg.jpg`} />
      <section className="section">
        <div className="container destination-detail-grid">
          {destinations.map((item, index) => (
            <article className="destination-detail" key={item.name}>
              <div className="destination-detail-image">
                <img src={item.image} alt={item.name} />
                <span>0{index + 1}</span>
              </div>
              <div className="destination-detail-copy">
                <p className="eyebrow">{item.eyebrow}</p>
                <h2>{item.name}</h2>
                <p>{item.text}</p>
                <NavLink className="text-link" to="/contact">Plan this trip <span>→</span></NavLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main>
      <PageHero eyebrow="Our story" title="Travel with purpose." text="A team that listens, plans carefully and stays by your side." image={`${assets}/imgi_24_file_000000009074824690f5e27fbc2295e7-72ixuyl4Txpd2giU8ctu8w.png`} />
      <section className="section">
        <div className="container about-grid">
          <div className="about-image">
            <img src={`${assets}/imgi_24_file_000000009074824690f5e27fbc2295e7-72ixuyl4Txpd2giU8ctu8w.png`} alt="Rose Island Travel office" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">Who we are</p>
            <h2>Big adventures begin with honest conversations.</h2>
            <p>Rose Island Travel is a personalised travel service for people who want every journey to feel considered. We combine local knowledge, trusted partners and practical planning to create travel experiences that fit real budgets and real lives.</p>
            <p>Whether you’re booking a first international trip, reuniting with loved ones or chasing a new adventure, we make the process clear from start to finish.</p>
            <div className="about-stats">
              <div><strong>1:1</strong><span>Personal planning</span></div>
              <div><strong>9+</strong><span>Travel destinations</span></div>
              <div><strong>360°</strong><span>Trip support</span></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Services() {
  const services = [
    ['Visa assistance', 'Guidance and support for United Kingdom, Schengen, USA, Canada, UAE, Qatar and more.', '01'],
    ['Flights & hotels', 'Flights and accommodation selected around your timing, comfort and budget.', '02'],
    ['Curated tours', 'Local highlights, cultural experiences and tailored activities without the guesswork.', '03'],
    ['Airport & transfers', 'Smooth pickups and dependable ground transportation from arrival to departure.', '04'],
  ]
  return (
    <main>
      <PageHero eyebrow="Plan with confidence" title="Our services" text="Every essential detail, thoughtfully arranged by one dedicated team." image={`${assets}/imgi_23_scenic-view-of-an-airplane-wing-flying-high-above-the-clouds-on-a-clear-day-PFeXf4yUq2TSRZoaCx3qjg.jpg`} />
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map(([title, text, number]) => (
              <article className="service-card" key={title}>
                <span className="service-number">{number}</span>
                <h2>{title}</h2>
                <p>{text}</p>
                <NavLink className="text-link" to="/contact">Ask about this <span>→</span></NavLink>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <PageHero eyebrow="Let’s talk" title="Start planning." text="Tell us where you dream of going. We’ll take it from there." image={`${assets}/imgi_24_file_000000009074824690f5e27fbc2295e7-72ixuyl4Txpd2giU8ctu8w.png`} />
      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-details">
            <p className="eyebrow">Get in touch</p>
            <h2>We’re ready to help.</h2>
            <a href="tel:+2348101403008"><span>Call us</span>+234 810 140 3008</a>
            <a href="tel:+2347080022777"><span>Alternate</span>+234 708 002 2777</a>
            <a href="mailto:admin@roseislandtravel.com"><span>Email</span>admin@roseislandtravel.com</a>
            <p><span>Office</span>2 Bode Wasiimi, Bashorun Road, Ibadan, Oyo State</p>
          </div>
          <form className="contact-form" onSubmit={submit}>
            {sent ? (
              <div className="success-message">
                <p className="eyebrow">Thank you</p>
                <h2>Your enquiry has been received.</h2>
                <p>Our travel team will be in touch shortly.</p>
                <button type="button" className="button dark" onClick={() => setSent(false)}>Send another enquiry</button>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <label>Full name<input name="name" required placeholder="Your name" /></label>
                  <label>Email address<input name="email" type="email" required placeholder="you@email.com" /></label>
                </div>
                <div className="form-row">
                  <label>Phone number<input name="phone" type="tel" placeholder="+234" /></label>
                  <label>Interested in
                    <select name="service" defaultValue="">
                      <option value="" disabled>Select a service</option>
                      <option>Visa assistance</option>
                      <option>Flight booking</option>
                      <option>Hotel booking</option>
                      <option>Custom tour</option>
                      <option>Complete holiday package</option>
                    </select>
                  </label>
                </div>
                <div className="form-row">
                  <label>Destination<input name="destination" required placeholder="Where would you like to go?" /></label>
                  <label>Preferred travel date<input name="date" type="month" /></label>
                </div>
                <div className="form-row">
                  <label>Number of travellers
                    <select name="travellers" defaultValue="1">
                      <option value="1">1 traveller</option>
                      <option value="2">2 travellers</option>
                      <option value="3">3 travellers</option>
                      <option value="4">4 travellers</option>
                      <option value="5+">5+ travellers</option>
                    </select>
                  </label>
                  <label>Approximate budget
                    <select name="budget" defaultValue="">
                      <option value="" disabled>Select a budget</option>
                      <option>Under ₦500,000</option>
                      <option>₦500,000 – ₦1,000,000</option>
                      <option>₦1,000,000 – ₦2,500,000</option>
                      <option>₦2,500,000+</option>
                    </select>
                  </label>
                </div>
                <label>Tell us about your trip<textarea name="message" rows="5" required placeholder="Destination, dates and what matters most to you..." /></label>
                <button className="button dark" type="submit">Send enquiry</button>
              </>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}

function TermsAndConditions() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Terms & conditions"
        text="Please read these terms carefully before using our website or booking travel services."
        image={`${assets}/imgi_23_scenic-view-of-an-airplane-wing-flying-high-above-the-clouds-on-a-clear-day-PFeXf4yUq2TSRZoaCx3qjg.jpg`}
      />
      <section className="section legal-section">
        <div className="container legal-content">
          <p>By using the Rose Island Travel website or services, you agree to these terms. They cover website use, travel enquiries, bookings and our responsibilities.</p>

          <h2>Bookings and payments</h2>
          <p>A booking is confirmed only after availability has been checked and the required payment or deposit has been received. Prices, availability and travel requirements may change until confirmed in writing.</p>

          <h2>Prices and itineraries</h2>
          <p>Quotes are prepared based on the information available at the time of enquiry. Final itinerary details, taxes, baggage rules and supplier terms will be confirmed before payment.</p>

          <h2>Changes and cancellations</h2>
          <p>Supplier fares and policies may include non-refundable or partially refundable charges. Amendment or cancellation fees will be communicated before changes are made.</p>

          <h2>Travellers’ responsibilities</h2>
          <p>Travellers are responsible for valid passports, visas, health requirements, insurance and accurate personal information. Please review all booking documents and report any error promptly.</p>

          <h2>Liability</h2>
          <p>Rose Island Travel arranges services with independent airlines, hotels, tour operators and other providers. We are not responsible for delays or disruptions caused by those providers or circumstances outside our control.</p>

          <h2>Contact</h2>
          <p>For questions about these terms, contact <a href="mailto:admin@roseislandtravel.com">admin@roseislandtravel.com</a> or call <a href="tel:+2348101403008">+234 810 140 3008</a>.</p>
        </div>
      </section>
    </main>
  )
}

function PrivacyPolicy() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        text="How Rose Island Travel collects, uses and protects personal information."
        image={`${assets}/imgi_24_file_000000009074824690f5e27fbc2295e-72ixuyl4Txpd2giU8ctu8w.png`}
      />
      <section className="section legal-section">
        <div className="container legal-content">
          <p>Rose Island Travel respects your privacy and handles personal information responsibly. This policy explains what we collect, why we collect it and how you can contact us.</p>

          <h2>Information we collect</h2>
          <p>We may collect your name, contact details, travel preferences, passport or visa information when required for a booking, and the details you submit through our enquiry forms.</p>

          <h2>How we use information</h2>
          <p>We use personal information to respond to enquiries, arrange travel services, communicate about bookings and meet legal or supplier requirements.</p>

          <h2>Sharing information</h2>
          <p>Information may be shared only with airlines, hotels, visa authorities, insurers, tour providers or professional advisers when necessary to deliver a requested service or comply with the law.</p>

          <h2>Data retention and security</h2>
          <p>We retain personal information only for as long as necessary for bookings, legal obligations and legitimate business needs. We use reasonable measures to protect it from unauthorised access or misuse.</p>

          <h2>Your choices</h2>
          <p>You may request access, correction or deletion of your personal information, subject to legal and booking-record requirements, by contacting our team.</p>

          <h2>Contact</h2>
          <p>For privacy enquiries, email <a href="mailto:admin@roseislandtravel.com">admin@roseislandtravel.com</a> or call <a href="tel:+2348101403008">+234 810 140 3008</a>.</p>
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteMetadata />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/plan-trip" element={<Contact />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
