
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
        <h2>Building solutions through <span>technology.</span></h2>

        <p className="about-description">
          I'm Saanvi Patakoti, a Computer Science undergraduate
          passionate about software development and problem-solving.
          I enjoy turning ideas into practical applications and
          continuously improving my technical skills.
        </p>

        <p className="about-description">
          My experience includes working with Java, Python,
          full-stack development, databases and REST APIs.
          I am currently strengthening my problem-solving and
          software engineering skills as I prepare for professional
          opportunities.
        </p>

        <div className="about-stats">
          <div><strong>8.89</strong><span>CGPA</span></div>
          <div><strong>2027</strong><span>Graduating</span></div>
          <div><strong>02</strong><span>Featured Projects</span></div>
        </div>
      </motion.div>
    </section>
  );
}
