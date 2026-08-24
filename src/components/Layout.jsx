import { Link, NavLink } from 'react-router-dom';
export const WHATSAPP = '7021143829';
export const phone = '+917021143829';

const navigation = [
  ['Home', '/'],
  ['About', '/about'],
  ['Products', '/products'],
  ['Custom', '/custom-manufacturing'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
];

export function Header() {
  const toggleMenu = () => document.querySelector('.site-header nav')?.classList.toggle('open');
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span>SE</span>
        <b>Swaraj<small>ENTERPRISES</small></b>
      </Link>
      <button className="menu-toggle" onClick={toggleMenu} aria-label="Open menu">☰</button>
      <nav>
        {navigation.map(([label, to]) => (
          <NavLink key={to} end={to === '/'} to={to}>{label}</NavLink>
        ))}
      </nav>
      <Link className="quote-btn" to="/contact#enquiry">Get a quote <span>→</span></Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Link className="brand inverse" to="/">
            <span>SE</span>
            <b>Swaraj<small>ENTERPRISES</small></b>
          </Link>
          <p>Premium knitted collars and knitted cuffs for garment businesses that value the finish.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/about">About us</Link>
          <Link to="/products">Collar & cuff catalogue</Link>
          <Link to="/custom-manufacturing">Custom collars & cuffs</Link>
          <Link to="/gallery">Gallery</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Bipin Shopping Centre, Shop No. 2,<br />Govdevi Road, Bhandup West,<br />Mumbai – 400078</p>
          <Link to="/contact#enquiry">Send an enquiry →</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Swaraj Enterprises. All rights reserved.</span>
        <span>GSTIN: 27AGKPD4457E1ZH</span>
      </div>
    </footer>
  );
}

export function ContactActions() {
  const message = encodeURIComponent('Hello Swaraj Enterprises, I would like to enquire about knitted collars and cuffs.');
  return (
    <>
      <a className="whatsapp" href={`https://wa.me/${WHATSAPP}?text=${message}`} target="_blank" rel="noreferrer" aria-label="WhatsApp Swaraj Enterprises">
        ◔<span>WhatsApp us</span>
      </a>
      <div className="mobile-bar">
        <a href={`tel:${phone}`}>Call</a>
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <Link to="/contact#enquiry">Enquire</Link>
      </div>
    </>
  );
}

export function Layout({ children, home = false }) {
  return (
    <>
      {home && (
        <div className="topbar">
          <div className="wrap">
            <span>Knitted collars and cuffs for apparel businesses</span>
            <Link to="/contact">Mumbai, India <i>↗</i></Link>
          </div>
        </div>
      )}
      <Header />
      <main>{children}</main>
      <Footer />
      <ContactActions />
    </>
  );
}

export const CTA = ({ to = '/contact#enquiry', label = 'Get a quote', extraClass = 'primary' }) => (
  <Link className={`btn ${extraClass}`} to={to}>{label} <span>→</span></Link>
);
