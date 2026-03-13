import React from 'react';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import MainContent from './components/MainContent';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { useCart } from './context/CartContext';

const AppContent = () => {
  const { addToCart, toggleCart } = useCart();
  
  return (
    <div className="app">
      <Header onCartClick={toggleCart} />
      <MainContent onAddToCart={addToCart} />
      <CartDrawer />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
