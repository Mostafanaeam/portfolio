import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} mostafa naeam. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
