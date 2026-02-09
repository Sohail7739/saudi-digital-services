import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// Import all industry images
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

interface IndustryCardProps {
    industryKey: string;
    images: string[];
    title: string;
    description: string;
}

const IndustryCard: React.FC<IndustryCardProps> = ({ industryKey, images, title, description }) => {
    const [imageIndex, setImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setImageIndex((prev) => (prev + 1) % images.length);
        }, 4000); // Auto-slideshow every 4 seconds

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="card industry-card" style={{
            backgroundImage: `url(${images[imageIndex]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'background-image 1s ease-in-out'
        }}>
            <div className="card-title">{title}</div>
            <div className="card-text">{description}</div>
        </div>
    );
};

const IndustrySlider: React.FC = () => {
    const { t, isRTL } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);

    const industries = [
        {
            key: 'restaurants',
            images: [rest1, rest2, rest3]
        },
        {
            key: 'fashion',
            images: [fashion1, fashion2, fashion3]
        },
        {
            key: 'fitness',
            images: [gym1, gym2, gym3]
        },
        {
            key: 'medical',
            images: [medical1, medical2, medical3]
        },
        {
            key: 'realestate',
            images: [realestate1, realestate2, realestate3]
        },
        {
            key: 'startups',
            images: [startup1, startup2, startup3]
        }
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % (industries.length - 2));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + (industries.length - 2)) % (industries.length - 2));
    };

    // In RTL, translateX should be positive to slide to the right (view next items)
    const translateValue = isRTL ? (currentIndex * (100 / 3)) : -(currentIndex * (100 / 3));

    return (
        <div className="industry-slider-container">
            <div className="industry-slider-mask">
                <div
                    className="industry-grid-track"
                    style={{ transform: `translateX(${translateValue}%)` }}
                >
                    {industries.map((ind) => (
                        <div key={ind.key} className="industry-slide-item">
                            <IndustryCard
                                industryKey={ind.key}
                                images={ind.images}
                                title={t(`home.industries.${ind.key}.title`)}
                                description={t(`home.industries.${ind.key}.description`)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <button className="industry-nav prev" onClick={prevSlide} aria-label="Previous">
                <ChevronLeft size={24} />
            </button>
            <button className="industry-nav next" onClick={nextSlide} aria-label="Next">
                <ChevronRight size={24} />
            </button>

            <div className="industry-dots">
                {Array.from({ length: industries.length - 2 }).map((_, index) => (
                    <button
                        key={index}
                        className={`industry-dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => setCurrentIndex(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default IndustrySlider;
