# Central City Fashion

A modern, fully responsive single-page web application for **Central City Fashion** — a premium men's clothing boutique located in Axum, Tigray, Ethiopia.

Built with React + Vite, featuring a dark/light theme, animated hero, categorized product catalog, and real store contact information.

---

## Tech Stack

- **React 19** — component-based UI
- **Vite** — fast dev server and build tool
- **Vanilla CSS** — scoped component styles with CSS custom properties
- **typewriter-effect** — animated heading in the hero section
- **Google Maps Embed** — store location in the contact section

---

## Features

- Animated typewriter hero heading with decorative CSS background
- Dark / Light mode toggle with smooth transitions (persists via `data-theme`)
- Active nav link tracking via `IntersectionObserver`
- Product catalog organized by category (Jackets, Trousers, Shirts, Shoes) with expandable "See More"
- Buy Now buttons navigate directly to the contact section
- Instagram-style photo gallery
- About section with brand story and values
- Contact section with store info, WhatsApp/Call CTAs, and embedded Google Map (Axum, Tigray)
- Real SVG social media icons with brand-color hover effects
- Scroll-to-top button with spring animation
- Fully responsive — mobile, tablet, desktop

---

## Project Structure

```
clothix/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx / Header.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── FeaturedProducts.jsx / FeaturedProducts.css
│   │   ├── Gallery.jsx / Gallery.css
│   │   ├── About.jsx / About.css
│   │   ├── ContactForm.jsx / ContactForm.css
│   │   ├── Footer.jsx / Footer.css
│   │   └── ScrollToTop.jsx / ScrollToTop.css
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

### Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Store Information

| Detail | Info |
|---|---|
| Store Name | Central City Fashion |
| Location | Axum, Tigray, Ethiopia |
| Address | Near Ethio Telecom, Main Street |
| Phone | +251 91 234 5678 |
| Email | hello@centralcityfashion.et |
| Hours | Mon–Sat: 9:00 AM – 8:00 PM / Sun: 11:00 AM – 5:00 PM |

---

## Customization

All store-specific data (phone, email, address, WhatsApp link, product names, prices in ETB) is defined directly in the component files. To update:

- **Contact info & WhatsApp** → `ContactForm.jsx`, `Footer.jsx`, `Header.jsx`
- **Products & prices** → `FeaturedProducts.jsx`
- **Gallery images** → `Gallery.jsx`
- **Brand colors** → `src/styles/global.css` (CSS variables under `:root`)
- **Google Maps embed** → `ContactForm.jsx`

---

## License

This project was built for **Central City Fashion**, Axum, Ethiopia.  
All rights reserved © 2026 Central City Fashion.
