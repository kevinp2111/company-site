import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <h2 className="contact-title">Let's Build Something Amazing</h2>
          <p className="contact-description">
            Ready to transform your business with AI? Get in touch with our team
            and let's discuss how we can help you achieve your goals.
          </p>
          <div className="contact-details">
            <div className="detail-item">
              <div className="detail-icon">📧</div>
              <div>
                <div className="detail-label">Email</div>
                <div className="detail-value">hello@aicompany.tech</div>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">📍</div>
              <div>
                <div className="detail-label">Location</div>
                <div className="detail-value">San Francisco, CA</div>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">⏰</div>
              <div>
                <div className="detail-label">Response Time</div>
                <div className="detail-value">Within 24 hours</div>
              </div>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@company.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your Company"
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Tell us about your project..."
            ></textarea>
          </div>
          <button type="submit" className="submit-button">
            Send Message
            <span className="button-icon">✨</span>
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
