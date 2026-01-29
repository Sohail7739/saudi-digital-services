import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Industries: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('industries.hero.title')}</h1>
          <p className="section-subtitle">
            {t('industries.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '40px' }}>
            
            <div className="card">
              <div className="card-title">{t('industries.restaurants.title')}</div>
              <div className="card-text">
                <p>{t('industries.restaurants.description')}</p>
                <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
                  {t('industries.restaurants.features').map((feature: string, index: number) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-title">{t('industries.fashion.title')}</div>
              <div className="card-text">
                <p>{t('industries.fashion.description')}</p>
                <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
                  {t('industries.fashion.features').map((feature: string, index: number) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-title">{t('industries.fitness.title')}</div>
              <div className="card-text">
                <p>{t('industries.fitness.description')}</p>
                <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
                  {t('industries.fitness.features').map((feature: string, index: number) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-title">{t('industries.medical.title')}</div>
              <div className="card-text">
                <p>{t('industries.medical.description')}</p>
                <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
                  {t('industries.medical.features').map((feature: string, index: number) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-title">{t('industries.realestate.title')}</div>
              <div className="card-text">
                <p>{t('industries.realestate.description')}</p>
                <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
                  {t('industries.realestate.features').map((feature: string, index: number) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="card-title">{t('industries.startups.title')}</div>
              <div className="card-text">
                <p>{t('industries.startups.description')}</p>
                <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
                  {t('industries.startups.features').map((feature: string, index: number) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;