import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './CheckoutForm.css';

const CheckoutForm = ({ onBack }) => {
  const { cartTotal, cartItems, clearCart, setIsCartOpen } = useCart();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', address1: '', city: '', state: '', phone: '',
    cardNumber: '', expiry: '', cvv: ''
  });
  const [error, setError] = useState('');

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const proceedToPayment = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.address1 || !formData.city || !formData.state || !formData.phone) {
      setError('Please fill all shipping fields.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    const cleanCard = formData.cardNumber.replace(/\s+/g, '');
    if (cleanCard !== '4100280000001007') {
      setError('Invalid card. Please use the test Visa Card ending in 1007.');
      return;
    }
    if (!formData.expiry || !formData.cvv) {
      setError('Please fill in card expiry and CVV.');
      return;
    }

    // Here we simulate successful payment and backend save
    try {
      // Mocking fetch request to python backend for saving order
      const response = await fetch('http://localhost:8000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems,
          total: cartTotal,
          shipping: formData,
        })
      });
      console.log('Order processed', await response.json().catch(() => ({})));
    } catch (err) {
      console.log('Backend not available or mocking failed, but proceeding...');
    }

    alert('Payment Successful! Your order has been placed.');
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="checkout-container">
      <button className="back-btn" onClick={step === 1 ? onBack : () => setStep(1)}>
        &larr; Back
      </button>

      {error && <div className="error-alert">{error}</div>}

      {step === 1 ? (
        <form onSubmit={proceedToPayment} className="checkout-form">
          <h4>Shipping Address</h4>
          <div className="form-row">
            <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleInputChange} required />
            <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleInputChange} required />
          </div>
          <input name="address1" placeholder="Address Line 1" value={formData.address1} onChange={handleInputChange} required />
          <div className="form-row">
            <input name="city" placeholder="City" value={formData.city} onChange={handleInputChange} required />
            <select name="state" value={formData.state} onChange={handleInputChange} required>
              <option value="">Select State</option>
              <option value="DL">Delhi</option>
              <option value="MH">Maharashtra</option>
              <option value="KA">Karnataka</option>
              <option value="TS">Telangana</option>
            </select>
          </div>
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} required />
          
          <button type="submit" className="primary-btn">Proceed to Payment</button>
        </form>
      ) : (
        <form onSubmit={handlePayment} className="checkout-form payment-form">
          <h4>Payment Integration (Razorpay Sim)</h4>
          <div className="payment-card">
            <input 
              name="cardNumber" 
              placeholder="Card Number (Test Visa: 4100 2800 0000 1007)" 
              value={formData.cardNumber} 
              onChange={handleInputChange} 
              required 
            />
            <div className="form-row">
              <input name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleInputChange} required />
              <input type="password" name="cvv" placeholder="CVV" value={formData.cvv} onChange={handleInputChange} required maxLength="4" />
            </div>
          </div>
          
          <button type="submit" className="primary-btn pay-btn">
            Pay ₹{cartTotal}
          </button>
        </form>
      )}
    </div>
  );
};

export default CheckoutForm;
