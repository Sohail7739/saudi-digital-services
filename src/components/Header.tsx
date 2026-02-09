import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../images/dehaalogo.png';

const Header: React.FC = () => {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <img src={logo} alt={t('header.logo')} className="logo-img" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav">
              <li><Link to="/">{t('header.nav.home')}</Link></li>
              <li><Link to="/industries">{t('header.nav.industries')}</Link></li>
              <li><Link to="/about">{t('header.nav.about')}</Link></li>
              <li><Link to="/services">{t('header.nav.services')}</Link></li>
              <li><Link to="/process">{t('header.nav.process')}</Link></li>
              <li><Link to="/pricing">{t('header.nav.pricing')}</Link></li>
              <li><Link to="/portfolio">{t('header.nav.portfolio')}</Link></li>
              <li><Link to="/testimonials">{t('header.nav.testimonials')}</Link></li>
              <li><Link to="/faq">{t('header.nav.faq')}</Link></li>
              <li><Link to="/contact">{t('header.nav.contact')}</Link></li>
            </ul>
          </nav>

          <div className="header-right">
            <LanguageSwitcher />

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="mobile-nav-list">
            <li><Link to="/" onClick={closeMobileMenu}>{t('header.nav.home')}</Link></li>
            <li><Link to="/industries" onClick={closeMobileMenu}>{t('header.nav.industries')}</Link></li>
            <li><Link to="/about" onClick={closeMobileMenu}>{t('header.nav.about')}</Link></li>
            <li><Link to="/services" onClick={closeMobileMenu}>{t('header.nav.services')}</Link></li>
            <li><Link to="/process" onClick={closeMobileMenu}>{t('header.nav.process')}</Link></li>
            <li><Link to="/pricing" onClick={closeMobileMenu}>{t('header.nav.pricing')}</Link></li>
            <li><Link to="/portfolio" onClick={closeMobileMenu}>{t('header.nav.portfolio')}</Link></li>
            <li><Link to="/testimonials" onClick={closeMobileMenu}>{t('header.nav.testimonials')}</Link></li>
            <li><Link to="/faq" onClick={closeMobileMenu}>{t('header.nav.faq')}</Link></li>
            <li><Link to="/contact" onClick={closeMobileMenu}>{t('header.nav.contact')}</Link></li>
          </ul>
        </nav>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
        )}
      </div>
    </header>
  );
};

export default Header;