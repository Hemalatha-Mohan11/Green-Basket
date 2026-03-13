import React, { useMemo } from 'react';
import ProductCard from './ProductCard';
import { products } from '../data';
import './MainContent.css';

const MainContent = ({ onAddToCart }) => {

  const categories = useMemo(() => {
    return [...new Set(products.map(p => p.category))];
  }, []);

  return (
    <div className="main-content">
      <div className="main-container">
        <div className="hero-banner">
          <div className="hero-text">
            <h1>Grocery delivery in 10 minutes</h1>
            <p>Fresh fruits, vegetables & more delivered right to your door.</p>
          </div>
        </div>

        {categories.map(category => (
          <section key={category} className="category-section">
            <div className="category-header">
              <h2>{category}</h2>
            </div>
            <div className="products-grid">
              {products
                .filter(p => p.category === category)
                .slice(0, 5) // Display 5 products per category as requested
                .map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={onAddToCart}
                  />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default MainContent;
