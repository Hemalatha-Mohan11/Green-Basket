import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Green Basket</h3>
          <p>India's last minute app. Fast and reliable grocery delivery.</p>
        </div>
        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li>Vegetables & Fruits</li>
            <li>Dairy & Breakfast</li>
            <li>Munchies</li>
            <li>Cold Drinks & Juices</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Links</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Green Basket (Blinkit Clone). All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
