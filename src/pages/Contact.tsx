import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    service: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert(t('contact.form.successMessage'));
  };

  return (
    <div>
      <section className="section" style={{ paddingTop: '120px', background: '#f8f9fa' }}>
        <div className="container">
          <h1 className="section-title">{t('contact.hero.title')}</h1>
          <p className="section-subtitle">
            {t('contact.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '60px' }}>
            
            {/* Contact Form */}
            <div>
              <div className="card">
                <h3 className="card-title">{t('contact.form.title')}</h3>
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                      {t('contact.form.name')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                      {t('contact.form.email')} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                      {t('contact.form.business')}
                    </label>
                    <input
                      type="text"
                      name="business"
                      value={formData.business}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                      {t('contact.form.service')}
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '5px',
                        fontSize: '1rem'
                      }}
                    >
                      <option value="">{t('contact.form.serviceOptions.select')}</option>
                      <option value="website">{t('contact.form.serviceOptions.website')}</option>
                      <option value="ecommerce">{t('contact.form.serviceOptions.ecommerce')}</option>
                      <option value="presence">{t('contact.form.serviceOptions.presence')}</option>
                      <option value="maintenance">{t('contact.form.serviceOptions.maintenance')}</option>
                      <option value="custom">{t('contact.form.serviceOptions.custom')}</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '30px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
                      {t('contact.form.message')}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '2px solid #e2e8f0',
                        borderRadius: '5px',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    {t('contact.form.submit')}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <div className="card" style={{ marginBottom: '30px' }}>
                <h3 className="card-title">{t('contact.info.title')}</h3>
                <div className="card-text">
                  <div style={{ marginBottom: '20px' }}>
                    <strong>📞 {t('contact.info.phone')}</strong><br />
                    +966 579 468 040
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <strong>📧 {t('contact.info.email')}</strong><br />
                    dehaatechnology@gmail.com
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <strong>📱 {t('contact.info.whatsapp')}</strong><br />
                    {t('contact.info.whatsappDesc')}
                  </div>
                  <div>
                    <strong>🏢 {t('contact.info.location')}</strong><br />
                    {t('contact.info.locationValue')}
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="card-title">{t('contact.whyChoose.title')}</h3>
                <div className="card-text">
                  <ul style={{ paddingLeft: '20px' }}>
                    {t('contact.whyChoose.features').map((feature: string, index: number) => (
                      <li key={index} style={{ marginBottom: '10px' }}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Social Media Card */}
              <div className="card" style={{ marginTop: '30px' }}>
                <h3 className="card-title">Follow Us on Social Media</h3>
                <div className="card-text">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <a href="https://github.com/dehaatechnology-hash" target="_blank" rel="noopener noreferrer" 
                       style={{ color: '#667eea', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>🐙</span> GitHub: dehaatechnology-hash
                    </a>
                    <a href="https://x.com/DehaaTec" target="_blank" rel="noopener noreferrer" 
                       style={{ color: '#667eea', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>🐦</span> Twitter: @DehaaTec
                    </a>
                    <a href="https://www.tiktok.com/@DehaaTec" target="_blank" rel="noopener noreferrer" 
                       style={{ color: '#667eea', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>🎵</span> TikTok: DehaaTec
                    </a>
                    <a href="https://www.instagram.com/dehaatechnology" target="_blank" rel="noopener noreferrer" 
                       style={{ color: '#667eea', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>📷</span> Instagram: dehaatechnology
                    </a>
                    <a href="https://linkedin.com/in/dehaa-technology-27a64b3ab" target="_blank" rel="noopener noreferrer" 
                       style={{ color: '#667eea', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>💼</span> LinkedIn: dehaa-technology
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;