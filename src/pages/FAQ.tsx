import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const FAQ: React.FC = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('faq.hero.title')}</h1>
          <p className="section-subtitle">
            {t('faq.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {t('faq.questions').map((faq: any, index: number) => (
              <div key={index} className="card" style={{ marginBottom: '20px' }}>
                <div 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="card-title" style={{ margin: 0 }}>{faq.question}</h3>
                  <span style={{ 
                    fontSize: '1.5rem', 
                    color: '#667eea',
                    transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                  }}>
                    +
                  </span>
                </div>
                {openIndex === index && (
                  <div className="card-text" style={{ 
                    marginTop: '20px', 
                    paddingTop: '20px', 
                    borderTop: '1px solid #eee',
                    animation: 'fadeIn 0.3s ease'
                  }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h3 className="card-title">{t('faq.stillHaveQuestions.title')}</h3>
            <p className="card-text" style={{ marginBottom: '30px' }}>
              {t('faq.stillHaveQuestions.description')}
            </p>
            <a href="/contact" className="btn btn-primary">{t('faq.stillHaveQuestions.button')}</a>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default FAQ;