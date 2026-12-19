
import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section className="section education" id="education">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">04 — EDUCATION</p>
        <h2>My academic <span>journey.</span></h2>

        <div className="education-list">
          <article className="education-card">
            <div className="education-year">2023 — 2027</div>
            <div>
              <h3>Bachelor of Technology — Computer Science</h3>
              <p>G. Narayanamma Institute of Technology and Science</p>
              <p>JNTU Hyderabad</p>
              <span className="education-score">CGPA: 8.89</span>
            </div>
          </article>

          <article className="education-card">
            <div className="education-year">2021 — 2023</div>
            <div>
              <h3>Intermediate — MPC</h3>
              <p>Narayana Junior College, Telangana Board</p>
              <span className="education-score">CGPA: 98.6</span>
            </div>
          </article>

          <article className="education-card">
            <div className="education-year">2021</div>
            <div>
              <h3>Secondary School Certificate</h3>
              <p>Sri Sathya Sai Vidya Vihar High School</p>
              <span className="education-score">CGPA: 10.0</span>
            </div>
          </article>
        </div>
      </motion.div>
    </section>
  );
}
