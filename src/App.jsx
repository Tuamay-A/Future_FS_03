import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import Gallery from './components/Gallery'
import About from './components/About'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Loader from './components/Loader'
import SizeGuide from './components/SizeGuide'
import CategoryPage from './components/CategoryPage'

function App() {
  const [loading, setLoading]       = useState(true)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [selectedCategoryId, setSelectedCategoryId] = useState(null)

  // Quick reset scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [selectedCategoryId])

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}

      <Header onHomeClick={() => setSelectedCategoryId(null)} />
      <main>
        {selectedCategoryId ? (
          <CategoryPage
            categoryId={selectedCategoryId}
            onBack={() => setSelectedCategoryId(null)}
            onSizeGuide={() => setSizeGuideOpen(true)}
          />
        ) : (
          <>
            <Hero />
            <FeaturedProducts onExplore={(id) => setSelectedCategoryId(id)} />
            <Gallery />
            <About />
            <section id="contact">
              <ContactForm />
            </section>
          </>
        )}
      </main>
      <Footer />
      <ScrollToTop />

      <SizeGuide open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </>
  )
}

export default App
