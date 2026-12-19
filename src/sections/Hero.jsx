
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
          Building
          <br />
          software with <span>purpose.</span>
        </h1>

        <p className="hero-description">
          Computer Science undergraduate graduating in 2027,
          with an interest in software engineering, full-stack
          development and problem-solving. I enjoy building
          practical applications and turning ideas into working solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work <span>↗</span>
          </a>

          <a href="/resume.pdf" download className="secondary-btn">
            Download Resume ↓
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
