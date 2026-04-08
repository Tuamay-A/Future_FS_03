import { useState } from 'react'
import './FeaturedProducts.css'

const categories = [
  {
    id: 'jackets',
    label: 'Jackets',
    items: [
      { id: 1, name: 'Classic Slim Blazer', price: 'ETB 4,500', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80' },
      { id: 2, name: 'Leather Biker Jacket', price: 'ETB 6,200', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80' },
      { id: 3, name: 'Wool Overcoat', price: 'ETB 7,800', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80' },
      { id: 4, name: 'Denim Jacket', price: 'ETB 3,200', image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80' },
      { id: 5, name: 'Bomber Jacket', price: 'ETB 4,100', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80' },
      { id: 6, name: 'Trench Coat', price: 'ETB 8,500', image: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=80' },
    ],
  },
  {
    id: 'trousers',
    label: 'Trousers',
    items: [
      { id: 1, name: 'Tailored Chino', price: 'ETB 2,400', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80' },
      { id: 2, name: 'Slim Fit Dress Pants', price: 'ETB 2,900', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4e5b?w=600&q=80' },
      { id: 3, name: 'Casual Jogger', price: 'ETB 1,800', image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80' },
      { id: 4, name: 'Linen Trousers', price: 'ETB 2,200', image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=80' },
      { id: 5, name: 'Cargo Pants', price: 'ETB 2,600', image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80' },
      { id: 6, name: 'Classic Denim Jeans', price: 'ETB 2,100', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80' },
    ],
  },
  {
    id: 'shirts',
    label: 'Shirts',
    items: [
      { id: 1, name: 'Premium Oxford Shirt', price: 'ETB 1,900', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80' },
      { id: 2, name: 'Casual Linen Shirt', price: 'ETB 1,650', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80' },
      { id: 3, name: 'Slim Fit Dress Shirt', price: 'ETB 2,100', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80' },
      { id: 4, name: 'Flannel Check Shirt', price: 'ETB 1,750', image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80' },
      { id: 5, name: 'Polo Shirt', price: 'ETB 1,400', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80' },
      { id: 6, name: 'Merino Turtleneck', price: 'ETB 2,300', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80' },
    ],
  },
  {
    id: 'shoes',
    label: 'Shoes',
    items: [
      { id: 1, name: 'Classic Oxford Shoes', price: 'ETB 5,500', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80' },
      { id: 2, name: 'Leather Derby Shoes', price: 'ETB 4,800', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80' },
      { id: 3, name: 'White Sneakers', price: 'ETB 3,200', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80' },
      { id: 4, name: 'Chelsea Boots', price: 'ETB 6,100', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80' },
      { id: 5, name: 'Suede Loafers', price: 'ETB 4,200', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80' },
      { id: 6, name: 'Desert Boots', price: 'ETB 3,900', image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=80' },
    ],
  },
]

const INITIAL_SHOW = 3

function CategorySection({ category }) {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? category.items : category.items.slice(0, INITIAL_SHOW)

  return (
    <div className="category">
      <div className="category__header">
        <h3 className="category__title">{category.label}</h3>
        <div className="gold-divider" />
      </div>

      <div className="products__grid">
        {visible.map((item) => (
          <div key={item.id} className="product-card">
            <div className="product-card__img-wrap">
              <img src={item.image} alt={item.name} loading="lazy" />
            </div>
            <div className="product-card__info">
              <h4 className="product-card__name">{item.name}</h4>
              <span className="product-card__price">{item.price}</span>
            </div>
            <div className="product-card__footer">
              <a href="#contact" className="btn-primary product-card__btn">Buy Now</a>
            </div>
          </div>
        ))}
      </div>

      <div className="category__footer">
        <button
          className="btn-outline category__see-more"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? 'Show Less' : 'See More'}
        </button>
      </div>
    </div>
  )
}

export default function FeaturedProducts() {
  return (
    <section id="products" className="products">
      <div className="container">
        <div className="products__header">
          <p className="section-label">Our Collection</p>
          <h2 className="section-title">Shop by Category</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">
            Premium pieces for the modern man — browse by category and find your style.
          </p>
        </div>

        {categories.map((cat) => (
          <CategorySection key={cat.id} category={cat} />
        ))}
      </div>
    </section>
  )
}
