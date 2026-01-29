import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('about.hero.title')}</h1>
          <p className="section-subtitle">
            {t('about.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '30px', color: '#1a365d' }}>{t('about.story.title')}</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#666', marginBottom: '20px' }}>
                {t('about.story.text1')}
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#666' }}>
                {t('about.story.text2')}
              </p>
            </div>
            <div>
              <div className="card">
                <h3 className="card-title">{t('about.vision.title')}</h3>
                <p className="card-text">{t('about.vision.text')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <h2 className="section-title">{t('about.values.title')}</h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-title">{t('about.values.transparency.title')}</div>
              <div className="card-text">{t('about.values.transparency.description')}</div>
            </div>
            <div className="card">
              <div className="card-title">{t('about.values.quality.title')}</div>
              <div className="card-text">{t('about.values.quality.description')}</div>
            </div>
            <div className="card">
              <div className="card-title">{t('about.values.partnership.title')}</div>
              <div className="card-text">{t('about.values.partnership.description')}</div>
            </div>
            <div className="card">
              <div className="card-title">{t('about.values.success.title')}</div>
              <div className="card-text">{t('about.values.success.description')}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;