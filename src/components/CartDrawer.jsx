import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import CheckoutForm from './CheckoutForm';
import './CartDrawer.css';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
  const [isCheckout, setIsCheckout] = useState(false);

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
      <div className="cart-drawer">
        <div className="cart-header">
          <h3>{isCheckout ? 'Checkout' : 'My Cart'}</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
        </div>

        <div className="cart-content">
          {isCheckout ? (
            <CheckoutForm onBack={() => setIsCheckout(false)} />
          ) : (
            <>
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <p>Your cart is empty</p>
                  <button className="continue-btn" onClick={() => setIsCartOpen(false)}>
                    Browse Products
                  </button>
                </div>
              ) : (
                <div className="cart-items">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>₹{item.price}</p>
                      </div>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="bill-details">
                    <h4>Bill Details</h4>
                    <div className="bill-row">
                      <span>Item Total</span>
                      <span>₹{cartTotal}</span>
                    </div>
                    <div className="bill-row">
                      <span>Delivery charge</span>
                      <span className="free">FREE</span>
                    </div>
                    <div className="bill-row total">
                      <span>Grand Total</span>
                      <span>₹{cartTotal}</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {!isCheckout && cartItems.length > 0 && (
          <div className="cart-footer">
            <button className="checkout-btn" onClick={() => setIsCheckout(true)}>
              <span>Proceed to Pay</span>
              <span>₹{cartTotal} &rarr;</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
