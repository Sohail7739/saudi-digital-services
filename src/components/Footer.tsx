import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>{t('footer.company.name')}</h3>
            <p>{t('footer.company.tagline')}</p>
            <p>{t('footer.company.description')}</p>
          </div>
          
          <div className="footer-section">
            <h3>{t('footer.services.title')}</h3>
            <ul>
              {t('footer.services.links').map((link: string, index: number) => (
                <li key={index}><Link to="/services">{link}</Link></li>
              ))}
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>{t('footer.quickLinks.title')}</h3>
            <ul>
              <li><Link to="/about">{t('footer.quickLinks.links.0')}</Link></li>
              <li><Link to="/industries">{t('footer.quickLinks.links.1')}</Link></li>
              <li><Link to="/process">{t('footer.quickLinks.links.2')}</Link></li>
              <li><Link to="/pricing">{t('footer.quickLinks.links.3')}</Link></li>
              <li><Link to="/contact">{t('footer.quickLinks.links.4')}</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>{t('footer.contact.title')}</h3>
            <ul>
              <li>{t('footer.contact.phone')}</li>
              <li>{t('footer.contact.email')}</li>
              <li>{t('footer.contact.whatsapp')}</li>
              <li>{t('footer.contact.location')}</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;