import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Testimonials: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('testimonials.hero.title')}</h1>
          <p className="section-subtitle">
            {t('testimonials.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {t('testimonials.testimonials').map((testimonial: any, index: number) => (
              <div key={index} className="card">
                <div style={{ marginBottom: '20px' }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} style={{ color: '#ffd700', fontSize: '1.2rem' }}>⭐</span>
                  ))}
                </div>
                <p className="card-text" style={{ 
                  fontSize: '1.1rem', 
                  fontStyle: 'italic', 
                  marginBottom: '20px',
                  lineHeight: '1.6'
                }}>
                  "{testimonial.text}"
                </p>
                <div style={{ borderTop: '1px solid #eee', paddingTop: '15px' }}>
                  <div style={{ fontWeight: '600', color: '#1a365d' }}>
                    {testimonial.name}
                  </div>
                  <div style={{ color: '#667eea', fontSize: '0.9rem' }}>
                    {testimonial.business}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>{t('testimonials.cta.title')}</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '40px', opacity: 0.9 }}>
            {t('testimonials.cta.subtitle')}
          </p>
          <a href="/contact" className="btn btn-secondary">{t('testimonials.cta.button')}</a>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;