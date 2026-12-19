
import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'C', 'SQL']
  },
  {
    title: 'Computer Science Fundamentals',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'DBMS',
      'Computer Networks'
    ]
  },
  {
    title: 'Development & Frameworks',
    skills: [
      'Spring Boot',
      'Flask',
      'React',
      'Node.js',
      'Express.js',
      'REST APIs'
    ]
  },
  {
    title: 'Databases & Developer Tools',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'AWS EC2',
      'Git',
      'GitHub'
    ]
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
        <p className="section-label">02 — TECHNICAL SKILLS</p>

        <h2>
          My technical <span>toolkit.</span>
        </h2>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.div
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <span className="skill-number">
                0{index + 1}
              </span>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
