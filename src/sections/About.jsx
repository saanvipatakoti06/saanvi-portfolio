
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="about section" id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">01 — ABOUT ME</p>

        <h2>
          Curious mind. <span>Practical solutions.</span>
        </h2>

        <p className="about-description">
          I'm Saanvi Patakoti, a Computer Science undergraduate
          graduating in 2027. I am interested in software engineering
          and enjoy developing applications that solve practical problems.
        </p>

        <p className="about-description">
          My technical experience includes Java, Python, full-stack
          development, REST APIs and database management. Through
          projects like ResumeIQ and Back2U, I've explored application
          development, backend integration and problem-solving.
          I'm continuously strengthening my foundations in data
          structures, algorithms and core computer science.
        </p>

        <div className="about-stats">
          <div>
            <strong>8.89</strong>
            <span>CGPA</span>
          </div>

          <div>
            <strong>2027</strong>
            <span>GRADUATING</span>
          </div>

          <div>
            <strong>02</strong>
            <span>FEATURED PROJECTS</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
