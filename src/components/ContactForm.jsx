import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import './ContactForm.css'

// ── Replace these with your real EmailJS credentials ──────────────────
// 1. Go to https://www.emailjs.com and create a free account
// 2. Create an Email Service (Gmail, Outlook, etc.) and copy the Service ID
// 3. Create an Email Template and copy the Template ID
// 4. Go to Account → API Keys and copy your Public Key
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'AbCdEfGhIjKlMnOp'
// ─────────────────────────────────────────────────────────────────────

export default function ContactForm() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [form, setForm]     = useState({ name: '', phone: '', message: '' })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', phone: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <div className="contact">
      <div className="container contact__inner">
        {/* Info Column */}
        <div className="contact__info">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Find Us in Axum</h2>
          <div className="gold-divider" />
          <p className="contact__desc">
            Have a question about sizing, availability, or our collection? Visit us in Axum or send us a message below — we'd love to hear from you.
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
              href="https://t.me/+251912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__action-btn contact__action-btn--telegram"
            >
              <span>💬</span> Telegram Us
            </a>
            <a
              href="tel:+251912345678"
              className="contact__action-btn contact__action-btn--call"
            >
              <span>📞</span> Call Us
            </a>
          </div>
        </div>

        {/* Right Column — Form + Map */}
        <div className="contact__right">

          {/* EmailJS Contact Form */}
          <div className="contact__form-wrap">
            <h3 className="contact__form-title">Send Us a Message</h3>
            <form ref={formRef} onSubmit={handleSubmit} className="contact__form" noValidate>
              <div className="contact__field">
                <label htmlFor="cf-name" className="contact__label">Full Name</label>
                <input
                  id="cf-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="contact__input"
                  placeholder="e.g. Dawit Haile"
                  required
                  disabled={status === 'sending'}
                />
              </div>
              <div className="contact__field">
                <label htmlFor="cf-phone" className="contact__label">Phone Number</label>
                <input
                  id="cf-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="contact__input"
                  placeholder="e.g. +251 91 234 5678"
                  required
                  disabled={status === 'sending'}
                />
              </div>
              <div className="contact__field">
                <label htmlFor="cf-message" className="contact__label">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="contact__input contact__textarea"
                  placeholder="Ask about a product, size, or anything else…"
                  rows={4}
                  required
                  disabled={status === 'sending'}
                />
              </div>

              {status === 'success' && (
                <div className="contact__feedback contact__feedback--success">
                  ✅ Message sent! We'll respond soon.
                </div>
              )}
              {status === 'error' && (
                <div className="contact__feedback contact__feedback--error">
                  ❌ Something went wrong. Please call or Telegram us instead.
                </div>
              )}

              <button
                type="submit"
                className="contact__submit btn-primary"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Google Maps — Axum Town Center */}
          <div className="contact__map-wrap">
            <iframe
              title="Central City Fashion — Axum, Tigray"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3878.2294848491!2d38.71500817503948!3d14.120809686015944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1679fb2b9da2f6f7%3A0x6a15ef5b2e4b77c2!2sAxum%2C%20Ethiopia!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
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
    </div>
  )
}
