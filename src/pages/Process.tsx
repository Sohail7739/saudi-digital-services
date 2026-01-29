import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Process: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('process.hero.title')}</h1>
          <p className="section-subtitle">
            {t('process.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            
            {t('process.steps').map((step: any, index: number) => (
              <div key={index} className="card" style={{ marginBottom: '30px', borderLeft: '5px solid #667eea' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: '#667eea', 
                    color: 'white', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontWeight: 'bold',
                    marginRight: '20px'
                  }}>{index + 1}</div>
                  <h3 className="card-title" style={{ margin: 0 }}>{step.title}</h3>
                </div>
                <div className="card-text">
                  {step.description}
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
};

export default Process;