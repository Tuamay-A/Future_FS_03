import { useState } from 'react'
import useScrollReveal from '../useScrollReveal'
import './FeaturedProducts.css'

// This component now acts as the Entry Overview for the categories
// The actual rendering of products has moved to CategoryPage.jsx

export const categories = [
  {
    id: 'jackets',
    label: 'Jackets',
    description: 'Elevate your outerwear with our premium selection of leather, denim, and wool jackets.',
    coverImage: 'src/assets/Jackets/jacket7.png',
    items: [
      { id: 1, name: 'Trench Coat',          price: 'ETB 8,500', image: 'src/assets/Jackets/jacket1.png' },
      { id: 2, name: 'Leather Biker Jacket', price: 'ETB 6,200', image: 'src/assets/Jackets/jacket2.png' },
      { id: 3, name: 'Wool Overcoat',        price: 'ETB 7,800', image: 'src/assets/Jackets/jacket3.png' },
      { id: 4, name: 'Denim Jacket',         price: 'ETB 3,200', image: 'src/assets/Jackets/jacket4.png' },
      { id: 5, name: 'Bomber Jacket',        price: 'ETB 4,100', image: 'src/assets/Jackets/jacket5.png' },
      { id: 6, name: 'Trench Coat',          price: 'ETB 8,500', image: 'src/assets/Jackets/jacket6.png' },
      { id: 7, name: 'Trench Coat',          price: 'ETB 8,500', image: 'src/assets/Jackets/jacket7.png' },
    ],
  },
  {
    id: 'trousers',
    label: 'Trousers',
    description: 'From tailored chinos to classic denim, find the perfect fit for any occasion.',
    coverImage: 'src/assets/Trousers/trousers1.png',
    items: [
      { id: 1, name: 'Tailored Chino',      price: 'ETB 2,400', image: 'src/assets/Trousers/trousers1.png' },
      { id: 2, name: 'Slim Fit Dress Pants',price: 'ETB 2,900', image: 'src/assets/Trousers/trousers2.png' },
      { id: 3, name: 'Casual Jogger',       price: 'ETB 1,800', image: 'src/assets/Trousers/trousers3.png' },
      { id: 4, name: 'Linen Trousers',      price: 'ETB 2,200', image: 'src/assets/Trousers/trousers4.png' },
      { id: 5, name: 'Cargo Pants',         price: 'ETB 2,600', image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=85' },
      { id: 6, name: 'Classic Denim Jeans', price: 'ETB 2,100', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=85' },
    ],
  },
  {
    id: 'shirts',
    label: 'Shirts',
    description: 'Discover versatile shirts crafted from the finest cotton and linen blends.',
    coverImage: 'https://images.unsplash.com/photo-1596755094514-f87e32f85f20?w=600&q=80',
    items: [
      { id: 1, name: 'Premium Oxford Shirt', price: 'ETB 1,900', image: 'src/assets/Tshirts/T-shirt1.png' },
      { id: 2, name: 'Casual Linen Shirt',   price: 'ETB 1,650', image: 'src/assets/Tshirts/T-shirt2.png' },
      { id: 3, name: 'Slim Fit Dress Shirt', price: 'ETB 2,100', image: 'src/assets/Tshirts/T-shirt3.png' },
      { id: 4, name: 'Flannel Check Shirt',  price: 'ETB 1,750', image: 'src/assets/Tshirts/T-shirt4.png' },
      { id: 5, name: 'Polo Shirt',           price: 'ETB 1,400', image: 'src/assets/Tshirts/T-shirt5.png' },
      { id: 6, name: 'Merino Turtleneck',    price: 'ETB 2,300', image: 'src/assets/Tshirts/T-shirt6.png' },
    ],
  },
  {
    id: 'shoes',
    label: 'Shoes',
    description: 'Step out in style with our collection of oxfords, loafers, and modern boots.',
    coverImage: 'src/assets/Shoes/shoes1.png',
    items: [
      { id: 1, name: 'Classic Oxford Shoes', price: 'ETB 5,500', image: 'src/assets/Shoes/shoes1.png' },
      { id: 2, name: 'Leather Derby Shoes',  price: 'ETB 4,800', image: 'src/assets/Shoes/shoes2.png' },
      { id: 3, name: 'White Sneakers',       price: 'ETB 3,200', image: 'src/assets/Shoes/shoes3.png' },
      { id: 4, name: 'Chelsea Boots',        price: 'ETB 6,100', image: 'src/assets/Shoes/shoes4.png' },
      { id: 5, name: 'Suede Loafers',        price: 'ETB 4,200', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=85' },
      { id: 6, name: 'Desert Boots',         price: 'ETB 3,900', image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=85' },
    ],
  },
]

const INITIAL_SHOW = 3

function CategoryOverview({ categories, onExplore }) {
  const handleScroll = (id) => {
    // We pass the id upward instead of scrolling directly
    if (onExplore) onExplore(id)
  }

  return (
    <div className="category-overview-grid">
      {categories.map((cat) => (
        <div key={cat.id} className="category-overview-card">
          <div className="category-overview-card__img-wrap">
            <img src={cat.coverImage} alt={cat.label} loading="lazy" />
          </div>
          <div className="category-overview-card__content">
            <h3 className="category-overview-card__title">{cat.label}</h3>
            <p className="category-overview-card__desc">{cat.description}</p>
            <button 
              className="btn-outline category-overview-card__btn"
              onClick={() => handleScroll(cat.id)}
            >
              EXPLORE
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function FeaturedProducts({ onExplore }) {
  const headerRef = useScrollReveal()
  return (
    <section id="products" className="products">
      <div className="container">
        <div ref={headerRef} className="products__header reveal">
          <h2 className="section-title">Shop by Category</h2>
          <div className="gold-divider" />
        </div>

        <CategoryOverview categories={categories} onExplore={onExplore} />
      </div>
    </section>
  )
}
