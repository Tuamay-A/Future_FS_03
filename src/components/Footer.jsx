import './Footer.css'

const quickLinks = [
  { label: 'Home',     href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'About',    href: '#about' },
  { label: 'Contact',  href: '#contact' },
]

const socials = [

  {
    label: 'Facebook',
    href: 'https://facebook.com/centralcityfashion',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com/@centralcityfashion',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: 'https://t.me/+251912345678',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.96-.64-.34-1 .22-1.58.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.11.03-1.84 1.17-5.18 3.42-.49.33-.93.49-1.32.48-.43-.01-1.26-.24-1.87-.44-.75-.24-.96-.48-.96-.48s.54-1.38 1.48-1.84c3.48-1.68 5.81-2.68 6.98-3.17 3.32-1.39 4.02-1.63 4.47-1.63.1 0 .32.02.43.1.09.06.14.16.15.26 0 .04.01.12.01.29z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">CENTRAL CITY FASHION</a>
          <p className="footer__tagline">
            Premium men's boutique in Axum, Tigray. Dress with purpose, live with style.
          </p>
          <div className="footer__socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`footer__social footer__social--${s.label.toLowerCase()}`}
                aria-label={s.label}
              >
                {s.svg}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__links">
          <h4 className="footer__heading">Quick Links</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="footer__link">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__hours">
          <h4 className="footer__heading">Opening Hours</h4>
          <ul className="footer__hours-list">
            <li><span>Monday – Friday</span><span>9:00 AM – 8:00 PM</span></li>
            <li><span>Saturday</span><span>9:00 AM – 8:00 PM</span></li>
            <li><span>Sunday</span><span>11:00 AM – 5:00 PM</span></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h4 className="footer__heading">Contact</h4>
          <p>Axum, Tigray, Ethiopia</p>
          <p>Near Ethio Telecom, Main Street</p>
          <a href="tel:+251912345678" className="footer__link footer__link--contact">+251 91 234 5678</a>
          <a href="mailto:hello@centralcityfashion.et" className="footer__link footer__link--contact">hello@centralcityfashion.et</a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} Central City Fashion. All rights reserved.</p>
          <p>Axum, Tigray, Ethiopia 🇪🇹</p>
        </div>
      </div>
    </footer>
  )
}
