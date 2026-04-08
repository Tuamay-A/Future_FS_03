import './ContactForm.css'

export default function ContactForm() {
  return (
    <div className="contact">
      <div className="container contact__inner">
        {/* Info Column */}
        <div className="contact__info">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Find Us in Axum</h2>
          <div className="gold-divider" />
          <p className="contact__desc">
            Have a question about sizing, availability, or our collection? Visit us in Axum or reach out — we'd love to hear from you.
          </p>

          <div className="contact__details">
            <div className="contact__detail">
              <span className="contact__detail-icon">📍</span>
              <div>
                <p className="contact__detail-label">Address</p>
                <p className="contact__detail-value">Axum, Tigray, Ethiopia</p>
                <p className="contact__detail-value">Near Ethio Telecom, Main Street</p>
              </div>
            </div>
            <div className="contact__detail">
              <span className="contact__detail-icon">🕐</span>
              <div>
                <p className="contact__detail-label">Opening Hours</p>
                <p className="contact__detail-value">Mon–Sat: 9:00 AM – 8:00 PM</p>
                <p className="contact__detail-value">Sunday: 11:00 AM – 5:00 PM</p>
              </div>
            </div>
            <div className="contact__detail">
              <span className="contact__detail-icon">✉️</span>
              <div>
                <p className="contact__detail-label">Email</p>
                <a href="mailto:hello@centralcityfashion.et" className="contact__detail-link">hello@centralcityfashion.et</a>
              </div>
            </div>
          </div>

          <div className="contact__actions">
            <a
              href="https://wa.me/251912345678?text=Hello%2C%20I'm%20interested%20in%20your%20collection"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__action-btn contact__action-btn--whatsapp"
            >
              <span>💬</span> WhatsApp Us
            </a>
            <a
              href="tel:+251912345678"
              className="contact__action-btn contact__action-btn--call"
            >
              <span>📞</span> Call Us
            </a>
          </div>
        </div>

        {/* Map Column */}
        <div className="contact__map-wrap">
          <iframe
            title="Central City Fashion — Axum, Tigray"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.5!2d38.7197!3d14.1201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1679f3e6e6e6e6e7%3A0x1234567890abcdef!2sEthio%20Telecom%2C%20Axum!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  )
}
