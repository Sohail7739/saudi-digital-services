import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Smartphone, TrendingUp, Settings, Shield } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import IndustrySlider from '../components/IndustrySlider';
import { useLanguage } from '../contexts/LanguageContext';

const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero Slider Section */}
      <HeroSlider />

      {/* Who You Help Section */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="section-title">{t('home.industries.title')}</h2>
          <IndustrySlider />
        </div>
      </section>

      {/* What You Do Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('home.services.title')}</h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon">
                <Globe size={24} />
              </div>
              <div className="card-title">{t('home.services.website.title')}</div>
              <div className="card-text">{t('home.services.website.description')}</div>
            </div>
            <div className="card">
              <div className="card-icon">
                <Smartphone size={24} />
              </div>
              <div className="card-title">{t('home.services.mobile.title')}</div>
              <div className="card-text">{t('home.services.mobile.description')}</div>
            </div>
            <div className="card">
              <div className="card-icon">
                <TrendingUp size={24} />
              </div>
              <div className="card-title">{t('home.services.visibility.title')}</div>
              <div className="card-text">{t('home.services.visibility.description')}</div>
            </div>
            <div className="card">
              <div className="card-icon">
                <Settings size={24} />
              </div>
              <div className="card-title">{t('home.services.automation.title')}</div>
              <div className="card-text">{t('home.services.automation.description')}</div>
            </div>
            <div className="card">
              <div className="card-icon">
                <Shield size={24} />
              </div>
              <div className="card-title">{t('home.services.security.title')}</div>
              <div className="card-text">{t('home.services.security.description')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose You Section */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="section-title">{t('home.whyChoose.title')}</h2>
          <p className="section-subtitle">{t('home.whyChoose.subtitle')}</p>
          <div className="grid grid-2">
            <div className="card">
              <div className="card-title">{t('home.whyChoose.saudiMarket.title')}</div>
              <div className="card-text">{t('home.whyChoose.saudiMarket.description')}</div>
            </div>
            <div className="card">
              <div className="card-title">{t('home.whyChoose.bilingual.title')}</div>
              <div className="card-text">{t('home.whyChoose.bilingual.description')}</div>
            </div>
            <div className="card">
              <div className="card-title">{t('home.whyChoose.affordable.title')}</div>
              <div className="card-text">{t('home.whyChoose.affordable.description')}</div>
            </div>
            <div className="card">
              <div className="card-title">{t('home.whyChoose.support.title')}</div>
              <div className="card-text">{t('home.whyChoose.support.description')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>{t('home.cta.title')}</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '40px', opacity: 0.9 }}>
            {t('home.cta.subtitle')}
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-secondary">{t('home.cta.getStarted')}</Link>
            <Link to="/pricing" className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>{t('home.cta.viewPricing')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;