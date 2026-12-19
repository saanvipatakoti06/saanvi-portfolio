import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="availability">
          <span className="status-dot" />
          OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES
        </div>

        <p className="hero-intro">HELLO, I'M SAANVI PATAKOTI</p>

        <h1>
          Engineering
          <br />
          ideas into <span>reality.</span>
        </h1>

        <p className="hero-description">
          Computer Science undergraduate and aspiring software
          engineer passionate about building meaningful,
          scalable and impactful digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-btn">
            Let's Connect
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/saanvipatakoti06"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            GH
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            IN
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-side-note"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
      </motion.div>

      <div className="hero-index">01 / 06</div>
    </section>
  );
}