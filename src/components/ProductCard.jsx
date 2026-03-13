import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-delivery-time">
          <span>8 MINS</span>
        </div>
      </div>
      <div className="product-details">
        <h3 className="product-name" title={product.name}>{product.name}</h3>
        <span className="product-weight">1 unit</span>
        <div className="product-price-action">
          <span className="product-price">₹{product.price}</span>
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
