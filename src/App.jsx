import { useEffect, useState } from 'react'
import {
  Armchair,
  ArrowRight,
  Box,
  Car,
  CheckCircle,
  ChevronDown,
  Clock3,
  FileText,
  Footprints,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from 'lucide-react'
import logo from './assets/logo.png'
import heroDriveway from './assets/site/hero-driveway.jpg'
import serviceDriveways from './assets/site/service-driveways.jpg'
import servicePatios from './assets/site/service-patios.jpg'
import serviceSidewalks from './assets/site/service-sidewalks.jpg'
import serviceSlabs from './assets/site/service-slabs.jpg'
import serviceRepairs from './assets/site/service-repairs.jpg'
import projectBefore from './assets/site/project-before.jpg'
import projectAfter from './assets/site/project-after.jpg'
import './App.css'

const phoneDisplay = '(555) 123-4567'
const phoneHref = 'tel:+15551234567'
const emailAddress = 'info@jgcconcrete.com'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Projects', href: '#projects' },
  { label: 'About Us', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  {
    title: 'Driveways',
    description: 'Durable, clean, and built to withstand daily use. Enhance curb appeal and add value.',
    image: serviceDriveways,
    icon: Car,
  },
  {
    title: 'Patios',
    description: 'Beautiful custom patios perfect for entertaining and outdoor living.',
    image: servicePatios,
    icon: Armchair,
  },
  {
    title: 'Sidewalks',
    description: 'Safe, smooth, and built to code. Quality sidewalks you can count on.',
    image: serviceSidewalks,
    icon: Footprints,
  },
  {
    title: 'Slabs',
    description: 'Strong concrete slabs for garages, additions, and commercial projects.',
    image: serviceSlabs,
    icon: Box,
  },
  {
    title: 'Repairs',
    description: 'Cracked or damaged concrete? We restore strength and appearance fast.',
    image: serviceRepairs,
    icon: Wrench,
  },
]

const trustItems = [
  {
    title: 'Licensed & Insured',
    description: 'Fully licensed and insured for your peace of mind.',
    icon: ShieldCheck,
  },
  {
    title: 'Quality Craftsmanship',
    description: 'Precision work with premium materials that last.',
    icon: Star,
  },
  {
    title: 'Free Estimates',
    description: 'No obligation. Honest quotes and clear communication.',
    icon: FileText,
  },
  {
    title: 'Reliable Service',
    description: 'On time, on budget, and always professional.',
    icon: Clock3,
  },
]

const projects = [
  { image: servicePatios, alt: 'Concrete patio with outdoor seating' },
  { image: serviceDriveways, alt: 'Fresh residential driveway' },
  { image: projectAfter, alt: 'Finished concrete driveway project' },
  { image: serviceSlabs, alt: 'Polished interior concrete slab' },
  { image: serviceSidewalks, alt: 'Concrete sidewalk beside landscaping' },
]

const aboutChecks = [
  'Family owned & operated',
  'Customer satisfaction guaranteed',
  'Attention to detail',
  'Built on honesty & hard work',
]

const stats = [
  { value: '10+', label: 'Years of Experience' },
  { value: '500+', label: 'Projects Completed' },
  { value: '100%', label: 'Satisfaction Guaranteed' },
]

const reviews = [
  {
    name: 'Carlos R.',
    text: 'JGC did an amazing job on our driveway. Very professional, on time, and the quality is top notch. Highly recommend!',
  },
  {
    name: 'Maria G.',
    text: 'They built a beautiful patio for our backyard. Great communication and attention to detail. Will definitely hire again!',
  },
  {
    name: 'David L.',
    text: 'Honest, reliable, and the work speaks for itself. My sidewalks and steps look perfect. Thank you JGC!',
  },
]

function BrandMark({ footer = false }) {
  return (
    <a className={`brand ${footer ? 'brand--footer' : ''}`} href="#home" aria-label="JGC Jose Gomez Concrete home">
      <img src={logo} alt="JGC Jose Gomez Concrete" width="426" height="240" />
    </a>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    if (data.get('company')) return

    const name = data.get('name')
    const phone = data.get('phone')
    const email = data.get('email')
    const service = data.get('service')
    const message = data.get('message')

    const subject = encodeURIComponent(`Free Estimate Request - ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\n${message}`,
    )

    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`
    setStatus('Your email app should open with your request ready to send.')
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="contact-form__honeypot"
      />
      <div className="contact-form__row">
        <label>
          Name
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" autoComplete="tel" required />
        </label>
      </div>
      <div className="contact-form__row">
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Service
          <select name="service" defaultValue="Driveways">
            {services.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </label>
      </div>
      <label>
        Project Details
        <textarea name="message" rows={4} required placeholder="Tell us about your project..." />
      </label>
      <button className="button button--primary contact-form__submit" type="submit">
        Get a Free Estimate <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
      </button>
      {status && <p className="contact-form__status" role="status">{status}</p>}
    </form>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (reduceMotion.matches) {
      document
        .querySelectorAll('[data-reveal]')
        .forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
        <div className="header-shell">
          <BrandMark />

          <nav className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
                {link.hasDropdown && <ChevronDown size={12} strokeWidth={3} aria-hidden="true" />}
              </a>
            ))}
          </nav>

          <a className="header-estimate" href="#contact">
            Get a Free Estimate <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="hero-section"
          style={{ '--hero-image': `url(${heroDriveway})` }}
        >
          <video
            className="hero-video"
            src="/hero-video.mp4"
            poster="/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="container hero-content" data-reveal>
            <h1>
              <span>Strong Foundations.</span>
              <span>Lasting Impressions.</span>
            </h1>
            <p>
              Professional concrete services built to last. From driveways to patios
              and everything in between, we deliver quality craftsmanship and dependable results.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#contact">
                Get a Free Estimate <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
              </a>
              <a className="button button--outline" href="#services">
                Our Services <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="section section--light section--services">
          <div className="container" data-reveal>
            <div className="section-kicker">
              <span />
              <strong>Our Services</strong>
              <span />
            </div>
            <h2>Built Right. Built to Last.</h2>

            <div className="services-grid" aria-label="Concrete services">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-card" key={service.title}>
                    <img src={service.image} alt="" loading="lazy" />
                    <div className="service-card__body">
                      <span className="service-icon" aria-hidden="true">
                        <Icon size={26} strokeWidth={2.8} />
                      </span>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <a href="#contact">
                        Learn More <ArrowRight size={15} strokeWidth={3} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Why customers choose us">
          <div className="container trust-grid">
            {trustItems.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="trust-item">
                  <Icon size={44} strokeWidth={1.9} aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="projects" className="section section--light section--projects">
          <div className="container" data-reveal>
            <div className="projects-heading">
              <div>
                <div className="section-kicker section-kicker--left">
                  <span />
                  <strong>Recent Projects</strong>
                </div>
                <h2>Quality You Can See</h2>
              </div>
              <a className="button button--white" href="#contact">
                View All Projects <ArrowRight size={16} strokeWidth={3} aria-hidden="true" />
              </a>
            </div>

            <div className="project-strip" aria-label="Recent concrete project photos">
              {projects.map((project) => (
                <img key={project.alt} src={project.image} alt={project.alt} loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about-band">
          <div className="container about-layout" data-reveal>
            <div className="about-photo">
              <img src={projectBefore} alt="Concrete surface before repair work" loading="lazy" />
            </div>

            <div className="about-copy">
              <p className="red-label">About Us</p>
              <h2>A Local Company You Can Trust</h2>
              <p>
                At JGC Jose Gomez Concrete, we take pride in delivering top-quality
                concrete work with integrity and hard work. With years of experience
                serving our community, we are committed to excellence in every
                project, large or small.
              </p>
              <div className="about-checks">
                {aboutChecks.map((item) => (
                  <span key={item}>
                    <CheckCircle size={16} strokeWidth={3} aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="stats-stack" aria-label="Company highlights">
              {stats.map((stat) => (
                <article key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="section section--light section--reviews">
          <div className="container" data-reveal>
            <div className="section-kicker">
              <span />
              <strong />
              <span />
            </div>
            <h2>What Our Clients Say</h2>

            <div className="reviews-grid">
              {reviews.map((review) => (
                <article className="review-card" key={review.name}>
                  <div className="review-top">
                    <Quote size={30} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    <div className="stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <p>{review.text}</p>
                  <strong>- {review.name}</strong>
                  <span>Homeowner</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="cta-band">
          <div className="container contact-layout" data-reveal>
            <div className="contact-intro">
              <h2>Ready to Get Started?</h2>
              <p>
                Request your free estimate today and let&apos;s build something great together.
                Fill out the form and we&apos;ll get back to you within one business day.
              </p>
              <div className="contact-channels">
                <a href={phoneHref}>
                  <Phone size={18} strokeWidth={2.5} aria-hidden="true" /> {phoneDisplay}
                </a>
                <a href={`mailto:${emailAddress}`}>
                  <Mail size={18} strokeWidth={2.5} aria-hidden="true" /> {emailAddress}
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-layout">
          <div className="footer-brand">
            <BrandMark footer />
            <p>Quality concrete work built to last. Proudly serving our community with honesty, integrity, and hard work.</p>
            <div className="social-links" aria-label="Social links">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="#home" aria-label="Instagram">i</a>
              <a href="#home" aria-label="Google">G</a>
            </div>
          </div>

          <nav aria-label="Quick links">
            <h3>Quick Links</h3>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <nav aria-label="Services">
            <h3>Services</h3>
            {services.map((service) => (
              <a key={service.title} href="#services">
                {service.title}
              </a>
            ))}
          </nav>

          <address>
            <h3>Contact Us</h3>
            <a href={phoneHref}>
              <Phone size={16} aria-hidden="true" />
              {phoneDisplay}
            </a>
            <a href="mailto:info@jgcconcrete.com">
              <Mail size={16} aria-hidden="true" />
              info@jgcconcrete.com
            </a>
            <span>
              <MapPin size={16} aria-hidden="true" />
              123 Concrete Way<br />Yourtown, TX 75001
            </span>
            <a className="button button--primary footer-button" href="#contact">
              Get a Free Estimate <ArrowRight size={16} strokeWidth={3} aria-hidden="true" />
            </a>
          </address>
        </div>

        <div className="container footer-bottom">
          <p>&copy; 2026 JGC Jose Gomez Concrete. All Rights Reserved.</p>
          <div>
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
