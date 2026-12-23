import React from 'react';
import { FiClock, FiPhone, FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer=()=> {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3 className="footer-heading">CUSTOMER CARE</h3>

          <div className="contact-item">
            <div className="icon-box">
              <FiClock />
            </div>
            <div className="contact-details">
              <h4>STORE HOURS</h4>
              <p>11:00 - 8:00, Monday - Saturday</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon-box">
              <FiPhone />
            </div>
            <div className="contact-details">
              <h4>CALL US</h4>
              <p>8248011327</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon-box">
              <FiMail />
            </div>
            <div className="contact-details">
              <h4>EMAIL US</h4>
              <p>niranjanbalasubramani.nb@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">HELP & INFORMATION</h3>
          <ul className="footer-links">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Frequently Asked Questions</li>
            <li>Support</li>
            <li>Contact us</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">STAY CONNECTED</h3>
          <p className="connected-text">Follow us on social media and stay up to date.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 shoppingzone. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;