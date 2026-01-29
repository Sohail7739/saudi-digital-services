import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Portfolio: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('portfolio.hero.title')}</h1>
          <p className="section-subtitle">
            {t('portfolio.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {t('portfolio.projects').map((project: any, index: number) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h3 className="card-title" style={{ margin: 0 }}>{project.name}</h3>
                  <span style={{ 
                    background: '#667eea', 
                    color: 'white', 
                    padding: '4px 12px', 
                    borderRadius: '15px', 
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    {project.industry}
                  </span>
                </div>
                <p className="card-text" style={{ marginBottom: '15px' }}>
                  {project.description}
                </p>
                <div style={{ 
                  background: '#f8f9fa', 
                  padding: '15px', 
                  borderRadius: '8px',
                  borderLeft: '4px solid #667eea'
                }}>
                  <strong style={{ color: '#1a365d' }}>{t('common.result')} </strong>
                  <span style={{ color: '#666' }}>{project.result}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h3 className="card-title">{t('portfolio.cta.title')}</h3>
            <p className="card-text" style={{ marginBottom: '30px' }}>
              {t('portfolio.cta.subtitle')}
            </p>
            <a href="/contact" className="btn btn-primary">{t('portfolio.cta.button')}</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;