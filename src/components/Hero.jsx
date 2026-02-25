import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Transforming Tomorrow with
          <span className="gradient-text"> Intelligent AI Solutions</span>
        </h1>
        <p className="hero-subtitle">
          Empowering businesses with cutting-edge artificial intelligence technology.
          From machine learning to computer vision, we turn data into strategic advantages.
        </p>
        <button className="cta-button">
          Start Your AI Journey
          <span className="button-arrow">→</span>
        </button>
      </div>
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
    </section>
  );
};

export default Hero;
