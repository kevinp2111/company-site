import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'Machine Learning',
      description: 'Build intelligent models that learn from data to predict outcomes, automate decisions, and unlock insights.',
      icon: '🧠',
      gradient: 'linear-gradient(135deg, #00d4ff 0%, #0091ff 100%)'
    },
    {
      title: 'Computer Vision',
      description: 'Enable machines to interpret and understand visual information from images and videos with precision.',
      icon: '👁️',
      gradient: 'linear-gradient(135deg, #7b2ff7 0%, #b537f2 100%)'
    },
    {
      title: 'Natural Language Processing',
      description: 'Transform text and speech into actionable insights with advanced NLP algorithms and understanding.',
      icon: '💬',
      gradient: 'linear-gradient(135deg, #f107ff 0%, #ff6ec7 100%)'
    },
    {
      title: 'AI Consulting',
      description: 'Strategic guidance to integrate AI into your business processes and achieve measurable ROI.',
      icon: '🚀',
      gradient: 'linear-gradient(135deg, #00ffc6 0%, #00d4ff 100%)'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="section-header">
          <h2 className="section-title">Our AI Services</h2>
          <p className="section-subtitle">
            Comprehensive AI solutions tailored to your business needs
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon" style={{ background: service.gradient }}>
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-shine"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
