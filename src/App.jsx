import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import Gallery from './components/Gallery'
import About from './components/About'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <Gallery />
        <About />
        <section id="contact">
          <ContactForm />
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default App
