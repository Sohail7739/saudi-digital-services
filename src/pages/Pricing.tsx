import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Pricing: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('pricing.hero.title')}</h1>
          <p className="section-subtitle">
            {t('pricing.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            
            {/* Starter Package */}
            <div className="card" style={{ textAlign: 'center', position: 'relative' }}>
              <h3 className="card-title">{t('pricing.packages.starter.title')}</h3>
              <p style={{ color: '#667eea', fontSize: '1.1rem', marginBottom: '20px' }}>
                {t('pricing.packages.starter.subtitle')}
              </p>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '20px' }}>
                {t('pricing.packages.starter.price')}
              </div>
              <div className="card-text" style={{ textAlign: 'left' }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {t('pricing.packages.starter.features').map((feature: string, index: number) => (
                    <li key={index} style={{ marginBottom: '10px' }}>✅ {feature}</li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '20px', width: '100%' }}>
                {t('pricing.packages.starter.button')}
              </Link>
            </div>

            {/* Growth Package */}
            <div className="card" style={{ 
              textAlign: 'center', 
              position: 'relative',
              border: '3px solid #667eea',
              transform: 'scale(1.05)'
            }}>
              <div style={{
                position: 'absolute',
                top: '-15px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: '#667eea',
                color: 'white',
                padding: '5px 20px',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: 'bold'
              }}>
                {t('pricing.packages.growth.popular')}
              </div>
              <h3 className="card-title">{t('pricing.packages.growth.title')}</h3>
              <p style={{ color: '#667eea', fontSize: '1.1rem', marginBottom: '20px' }}>
                {t('pricing.packages.growth.subtitle')}
              </p>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '20px' }}>
                {t('pricing.packages.growth.price')}
              </div>
              <div className="card-text" style={{ textAlign: 'left' }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {t('pricing.packages.growth.features').map((feature: string, index: number) => (
                    <li key={index} style={{ marginBottom: '10px' }}>✅ {feature}</li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '20px', width: '100%' }}>
                {t('pricing.packages.growth.button')}
              </Link>
            </div>

            {/* Custom Package */}
            <div className="card" style={{ textAlign: 'center', position: 'relative' }}>
              <h3 className="card-title">{t('pricing.packages.custom.title')}</h3>
              <p style={{ color: '#667eea', fontSize: '1.1rem', marginBottom: '20px' }}>
                {t('pricing.packages.custom.subtitle')}
              </p>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a365d', marginBottom: '20px' }}>
                {t('pricing.packages.custom.price')}
              </div>
              <div className="card-text" style={{ textAlign: 'left' }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {t('pricing.packages.custom.features').map((feature: string, index: number) => (
                    <li key={index} style={{ marginBottom: '10px' }}>✅ {feature}</li>
                  ))}
                </ul>
              </div>
              <Link to="/contact" className="btn btn-secondary" style={{ marginTop: '20px', width: '100%' }}>
                {t('pricing.packages.custom.button')}
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h3 className="card-title">{t('pricing.allInclude.title')}</h3>
            <div className="grid grid-2" style={{ textAlign: 'left', marginTop: '20px' }}>
              {t('pricing.allInclude.features').map((feature: string, index: number) => (
                <div key={index}>✅ {feature}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;