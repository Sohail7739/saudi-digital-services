import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

// Import industry images
import rest1 from '../images/industries/arab_resturant1.png';
import rest2 from '../images/industries/arab_resturant2.png';
import rest3 from '../images/industries/arab_resturant3.png';
import fashion1 from '../images/industries/clothe_shop.jpg';
import fashion2 from '../images/industries/clothe_shop1.jpg';
import fashion3 from '../images/industries/clothe_shop2.jpg';
import gym1 from '../images/industries/gym1.avif';
import gym2 from '../images/industries/gym2.jpg';
import gym3 from '../images/industries/gym3.jpg';
import medical1 from '../images/industries/clinic1.jpg';
import medical2 from '../images/industries/clinic2.jpg';
import medical3 from '../images/industries/clinic3.jpg';
import realestate1 from '../images/industries/realstate1.png';
import realestate2 from '../images/industries/realstate2.png';
import realestate3 from '../images/industries/realstate3.png';
import startup1 from '../images/industries/startupandshop1.jpg';
import startup2 from '../images/industries/startupandshop2.jpg';
import startup3 from '../images/industries/startupandshop3.jpg';

const Industries: React.FC = () => {
  const { t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    rest1, rest2, rest3,
    fashion1, fashion2, fashion3,
    gym1, gym2, gym3,
    medical1, medical2, medical3,
    realestate1, realestate2, realestate3,
    startup1, startup2, startup3
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div>
      <section className="industry-hero" style={{
        backgroundImage: `url(${images[currentImageIndex]})`
      }}>
        <div className="container">
          <div className="industry-hero-content">
            <h1 className="hero-title">{t('industries.hero.title')}</h1>
            <p className="hero-subtitle">
              {t('industries.hero.subtitle')}
            </p>
          </div>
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