import { useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import {
  Activity, ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2,
  ChevronRight, Clock3, HeartPulse, Home, Hospital, MapPin, Menu,
  Phone, ShieldCheck, Stethoscope, Users, X
} from "lucide-react";
import Booking from "./pages/Booking";
import "./App.css";

const services = [
  {
    number: "01",
    title: "Sports Rehabilitation",
    description: "Specialised injury management, athletic recovery and performance rehabilitation for individuals and sporting teams.",
    icon: Activity,
  },
  {
    number: "02",
    title: "Home Physiotherapy",
    description: "Professional physiotherapy delivered at your home, helping patients recover comfortably and safely.",
    icon: Home,
  },
  {
    number: "03",
    title: "Hospital Rehabilitation",
    description: "Coordinated rehabilitation services supporting patients through post-surgical recovery and hospital treatment.",
    icon: Hospital,
  },
  {
    number: "04",
    title: "Neurological Rehabilitation",
    description: "Personalised rehabilitation programmes supporting patients recovering from stroke and neurological conditions.",
    icon: HeartPulse,
  },
  {
    number: "05",
    title: "Corporate Wellness",
    description: "Workplace ergonomics, employee wellness programmes and occupational musculoskeletal assessments.",
    icon: Users,
  },
  {
    number: "06",
    title: "Medical Transportation",
    description: "Medical transportation and patient transfer coordination through appropriately equipped and licensed services.",
    icon: Activity,
  },
  {
    number: "07",
    title: "Medical Consultancy",
    description: "Professional rehabilitation consultancy, institutional partnerships and healthcare programme development.",
    icon: Stethoscope,
  },
  {
    number: "08",
    title: "Specialised Rehabilitation",
    description: "Individualised rehabilitation services designed around mobility, independence and functional recovery.",
    icon: ShieldCheck,
  },
];

function Brand({ footer = false }) {
  return (
    <Link className={`brand ${footer ? "brand-footer" : ""}`} to="/" aria-label="Reviva Health home">
      <span className="brand-mark"><Activity size={25} strokeWidth={2.3} /></span>
      <span className="brand-copy">
        <strong>REVIVA</strong>
        <small>HEALTH &amp; REHABILITATION</small>
      </span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const closeMenu = () => setMenuOpen(false);
  const navItems = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Why Reviva", "#why-us"],
    ["Contact", "#contact"],
  ];

  return (
    <>
      <div className="top-strip">
        <div className="site-container top-strip-inner">
          <span><MapPin size={14} /> Nairobi, Kenya</span>
          <span><HeartPulse size={14} /> Patient-centred rehabilitation approach</span>
          <span className="top-strip-note">Restoring Movement. Rebuilding Lives.</span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container nav-inner">
          <Brand />
          <button
            className="mobile-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={label} href={isHome ? href : `/${href}`} onClick={closeMenu}>{label}</a>
            ))}
            <Link className="nav-appointment" to="/booking" onClick={closeMenu}>
              Book Appointment <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

function SectionEyebrow({ children }) {
  return <div className="eyebrow"><span />{children}</div>;
}

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-overlay" />
          <div className="site-container hero-inner">
            <div className="hero-copy">
              <span className="hero-tag"><Activity size={15} /> PROFESSIONAL REHABILITATION SERVICES</span>
              <h1>Restoring Movement.<br /><span>Rebuilding Lives.</span></h1>
              <p>
                Comprehensive physiotherapy, sports rehabilitation and personalised
                recovery services designed to help you regain mobility, independence
                and quality of life.
              </p>
              <div className="hero-actions">
                <Link to="/booking" className="button button-primary">Book an Appointment <ArrowRight size={17} /></Link>
                <a href="#services" className="button button-ghost">Explore Our Services <ChevronRight size={17} /></a>
              </div>
              <div className="hero-trust">
                <span><CheckCircle2 size={17} /> Patient-centred care</span>
                <span><CheckCircle2 size={17} /> Professional rehabilitation</span>
              </div>
            </div>
            <div className="hero-location"><MapPin size={15} /> Nairobi, Kenya</div>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="site-container">
            <SectionEyebrow>WHO WE ARE</SectionEyebrow>
            <div className="intro-grid">
              <h2>Helping you move better, <span>live better.</span></h2>
              <div className="intro-copy">
                <p>REVIVA HEALTH is a proposed integrated rehabilitation and physiotherapy services organisation focused on supporting recovery, restoring physical function and improving quality of life.</p>
                <p>Through personalised treatment, professional rehabilitation and coordinated healthcare services, we aim to make quality rehabilitation more accessible.</p>
                <a className="text-link" href="#why-us">Discover our approach <ArrowUpRight size={16} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="site-container">
            <div className="section-heading">
              <div>
                <SectionEyebrow>WHAT WE OFFER</SectionEyebrow>
                <h2>Comprehensive care.<br /><span>Specialised recovery.</span></h2>
              </div>
              <p>From sports injuries to home-based rehabilitation, our proposed services cover a wide range of recovery and physical wellness needs.</p>
            </div>
            <div className="services-grid">
              {services.map(({ number, title, description, icon: Icon }) => (
                <article className="service-card" key={title}>
                  <div className="service-card-top"><span className="service-icon"><Icon size={22} /></span><span className="service-number">{number}</span></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link to="/booking" className="service-link">Make an enquiry <ArrowUpRight size={15} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section section-pad" id="why-us">
          <div className="site-container why-grid">
            <div className="why-visual">
              <div className="why-image-caption"><Activity size={24} /><span><strong>Recovery matters.</strong><small>Every movement counts.</small></span></div>
            </div>
            <div className="why-content">
              <SectionEyebrow>THE REVIVA APPROACH</SectionEyebrow>
              <h2>Rehabilitation that <span>puts people first.</span></h2>
              <p className="why-intro">Recovery is personal. We believe rehabilitation should be designed around individual needs, professional assessments and measurable progress.</p>
              <div className="why-feature"><span><ShieldCheck size={21} /></span><div><h3>Professional approach</h3><p>Care delivered by appropriately qualified professionals.</p></div></div>
              <div className="why-feature"><span><HeartPulse size={21} /></span><div><h3>Individualised care</h3><p>Rehabilitation programmes tailored to individual needs.</p></div></div>
              <div className="why-feature"><span><Home size={21} /></span><div><h3>Flexible access</h3><p>Clinic, home-based and institutional service options.</p></div></div>
            </div>
          </div>
        </section>

        <section className="booking-cta section-pad" id="booking">
          <div className="site-container booking-cta-inner">
            <div>
              <SectionEyebrow>TAKE THE FIRST STEP</SectionEyebrow>
              <h2>Your recovery <span>starts here.</span></h2>
              <p>Request an appointment or make an enquiry about the rehabilitation services we propose to offer.</p>
            </div>
            <Link to="/booking" className="button button-primary">Request an Appointment <ArrowRight size={17} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-container footer-main">
        <div className="footer-brand-column">
          <Brand footer />
          <p>Restoring movement, supporting recovery and improving lives through professional rehabilitation.</p>
        </div>
        <div className="footer-column"><h3>Quick Links</h3><a href="/#home">Home</a><a href="/#about">About Us</a><a href="/#services">Our Services</a><Link to="/booking">Appointments</Link></div>
        <div className="footer-column"><h3>Our Services</h3><a href="/#services">Sports Rehabilitation</a><a href="/#services">Home Physiotherapy</a><a href="/#services">Hospital Services</a><a href="/#services">Corporate Wellness</a></div>
        <div className="footer-column"><h3>Contact</h3><p><MapPin size={15} /> Nairobi, Kenya</p><p><Phone size={15} /> Contact details pending</p></div>
      </div>
      <div className="footer-bottom"><div className="site-container footer-bottom-inner"><span>© 2026 REVIVA HEALTH. Demonstration prototype.</span><span>Restoring Movement. Rebuilding Lives.</span></div></div>
    </footer>
  );
}

function BookingRoute() {
  return <><Header /><Booking /><Footer /></>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/booking" element={<BookingRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
