import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ marginTop: 'auto' }}>
      <div className="f-info">
        <div className="f-info-socials">
          <i className="fa-brands fa-square-instagram" style={{ fontSize: '1.5rem', color: 'var(--color-text-secondary)', marginRight: '1rem' }}></i>
          <i className="fa-brands fa-square-facebook" style={{ fontSize: '1.5rem', color: 'var(--color-text-secondary)', marginRight: '1rem' }}></i>
          <i className="fa-brands fa-square-twitter" style={{ fontSize: '1.5rem', color: 'var(--color-text-secondary)', marginRight: '1rem' }}></i>
          <i className="fa-brands fa-square-linkedin" style={{ fontSize: '1.5rem', color: 'var(--color-text-secondary)' }}></i>
        </div>
        <div className="f-info-brand"> &copy; Wanderlust Private Limited</div>
        <div className="f-info-links">
          <Link to="/privacy" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', marginRight: '1rem' }}>Privacy</Link>
          <Link to="/terms" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)' }}>Terms</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
