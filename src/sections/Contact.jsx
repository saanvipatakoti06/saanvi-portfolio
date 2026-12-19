
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">05 — GET IN TOUCH</p>

        <h2>Let's build something <span>great.</span></h2>

        <p className="contact-description">
          I'm actively looking for software engineering opportunities
          where I can learn, contribute and build meaningful solutions.
          Feel free to connect with me.
        </p>

        <div className="contact-links">
          <a href="mailto:saanvipatakoti@gmail.com" className="primary-btn">
            Email Me ↗
          </a>

          <a
            href="https://github.com/saanvipatakoti06"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            LinkedIn ↗
          </a>
        </div>
      </motion.div>
    </section>
  );
}
