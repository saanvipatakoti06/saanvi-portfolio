
import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'C', 'SQL']
  },
  {
    title: 'Core Computer Science',
    skills: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks']
  },
  {
    title: 'Development',
    skills: ['Spring Boot', 'Flask', 'REST APIs', 'React', 'Node.js', 'Express.js']
  },
  {
    title: 'Databases & Tools',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'AWS EC2', 'Git', 'GitHub']
  }
];

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">02 — MY EXPERTISE</p>
        <h2>Technologies I <span>work with.</span></h2>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-card" key={group.title}>
              <span className="skill-number">0{index + 1}</span>
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
