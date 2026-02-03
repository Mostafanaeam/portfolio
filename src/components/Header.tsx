import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header>
      <h1>mostafa naeam</h1>
      <p>Web Developer | mean stack | Programmer</p>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};

export default Header;
