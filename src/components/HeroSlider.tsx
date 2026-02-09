import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import img1 from '../images/homepage/homehero1.jpg';
import img2 from '../images/homepage/homehero2.jpeg';
import img3 from '../images/homepage/homehero3.jpg';
import img4 from '../images/homepage/homehero4.jpg';

const HeroSlider: React.FC = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = t('heroSlider.slides');

  const images = [img1, img2, img3, img4];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="hero-slider">
      <div className="slider-container">
        {slides.map((slide: any, index: number) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `url(${images[index]})`,
            }}
          >
            <div className="container">
              <div className="slide-content">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <div className="hero-buttons">
                  <Link to="/contact" className="btn btn-primary">
                    {slide.primaryButton}
                  </Link>
                  <Link to="/contact" className="btn btn-secondary">
                    {slide.secondaryButton}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="slider-nav prev" onClick={prevSlide}>
        <ChevronLeft size={24} />
      </button>
      <button className="slider-nav next" onClick={nextSlide}>
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="slider-dots">
        {slides.map((_: any, index: number) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;