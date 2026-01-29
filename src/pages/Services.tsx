import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('services.hero.title')}</h1>
          <p className="section-subtitle">
            {t('services.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '50px' }}>
            
            {/* Website Design */}
            <div className="card">
              <h3 className="card-title">{t('services.website.title')}</h3>
              <p style={{ fontSize: '1.2rem', color: '#667eea', marginBottom: '20px', fontWeight: '600' }}>
                {t('services.website.subtitle')}
              </p>
              <div className="card-text">
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.website.features.0')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.website.features.1')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.website.features.2')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.website.features.3')}</li>
                </ul>
              </div>
            </div>

            {/* Online Presence */}
            <div className="card">
              <h3 className="card-title">{t('services.presence.title')}</h3>
              <p style={{ fontSize: '1.2rem', color: '#667eea', marginBottom: '20px', fontWeight: '600' }}>
                {t('services.presence.subtitle')}
              </p>
              <div className="card-text">
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.presence.features.0')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.presence.features.1')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.presence.features.2')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.presence.features.3')}</li>
                </ul>
              </div>
            </div>

            {/* E-Commerce */}
            <div className="card">
              <h3 className="card-title">{t('services.ecommerce.title')}</h3>
              <p style={{ fontSize: '1.2rem', color: '#667eea', marginBottom: '20px', fontWeight: '600' }}>
                {t('services.ecommerce.subtitle')}
              </p>
              <div className="card-text">
                <p style={{ marginBottom: '15px' }}>{t('services.ecommerce.perfectFor')}</p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '10px' }}>{t('services.ecommerce.types.0')}</li>
                  <li style={{ marginBottom: '10px' }}>{t('services.ecommerce.types.1')}</li>
                  <li style={{ marginBottom: '10px' }}>{t('services.ecommerce.types.2')}</li>
                </ul>
              </div>
            </div>

            {/* Maintenance */}
            <div className="card">
              <h3 className="card-title">{t('services.maintenance.title')}</h3>
              <p style={{ fontSize: '1.2rem', color: '#667eea', marginBottom: '20px', fontWeight: '600' }}>
                {t('services.maintenance.subtitle')}
              </p>
              <div className="card-text">
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.maintenance.features.0')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.maintenance.features.1')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.maintenance.features.2')}</li>
                  <li style={{ marginBottom: '10px' }}>✅ {t('services.maintenance.features.3')}</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h3 className="card-title">{t('services.custom.title')}</h3>
            <p style={{ fontSize: '1.2rem', color: '#667eea', marginBottom: '20px', fontWeight: '600' }}>
              {t('services.custom.subtitle')}
            </p>
            <div className="card-text">
              <p style={{ marginBottom: '20px' }}>{t('services.custom.description')}</p>
              <div className="grid grid-3">
                <div>{t('services.custom.solutions.0')}</div>
                <div>{t('services.custom.solutions.1')}</div>
                <div>{t('services.custom.solutions.2')}</div>
                <div>{t('services.custom.solutions.3')}</div>
                <div>{t('services.custom.solutions.4')}</div>
                <div>{t('services.custom.solutions.5')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>{t('services.cta.title')}</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '40px', opacity: 0.9 }}>
            {t('services.cta.subtitle')}
          </p>
          <Link to="/contact" className="btn btn-secondary">{t('services.cta.button')}</Link>
        </div>
      </section>
    </div>
  );
};

export default Services;