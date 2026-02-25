import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">
            Building the Future with <span className="highlight">Intelligence</span>
          </h2>
          <p className="about-text">
            We are a team of AI researchers, engineers, and innovators dedicated to pushing
            the boundaries of what's possible with artificial intelligence. Our mission is to
            democratize AI technology and make it accessible to businesses of all sizes.
          </p>
          <p className="about-text">
            Since our inception, we've helped hundreds of companies transform their operations,
            unlock new revenue streams, and gain competitive advantages through intelligent
            automation and data-driven insights.
          </p>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">AI Experts</div>
            </div>
          </div>
        </div>
        <div className="about-visual">
          <div className="neural-network">
            <div className="node node-1"></div>
            <div className="node node-2"></div>
            <div className="node node-3"></div>
            <div className="node node-4"></div>
            <div className="node node-5"></div>
            <div className="connection conn-1"></div>
            <div className="connection conn-2"></div>
            <div className="connection conn-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
