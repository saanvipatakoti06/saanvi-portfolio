
import { motion } from 'framer-motion';

const projects = [
  {
    number: '01',
    name: 'ResumeIQ',
    category: 'AI-POWERED RESUME ANALYSIS',
    description:
      'A full-stack resume analysis platform that evaluates resumes against job descriptions. It uses TF-IDF and cosine similarity to assess relevance, identify missing skills and provide actionable insights. Spring Boot and Flask services communicate through REST APIs.',
    technologies: [
      'Python',
      'Flask',
      'Java',
      'Spring Boot',
      'React',
      'PostgreSQL',
      'TF-IDF'
    ],
    github: 'https://github.com/saanvipatakoti06/ResumeIQ'
  },
  {
    number: '02',
    name: 'Back2U',
    category: 'LOST & FOUND MANAGEMENT SYSTEM',
    description:
      'A web-based lost-and-found platform designed to simplify reporting and recovering misplaced items. It supports item tracking and claim verification, with REST APIs and MongoDB for data management. Deployed on AWS EC2.',
    technologies: [
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'AWS EC2'
    ],
    github: null
  }
];

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">03 — SELECTED WORK</p>

        <h2>
          Turning ideas into <span>applications.</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <span>↗</span>
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {project.github && (
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Source Code ↗
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
