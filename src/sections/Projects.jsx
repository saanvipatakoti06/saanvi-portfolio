
import { motion } from 'framer-motion';

const projects = [
  {
    number: '01',
    name: 'ResumeIQ',
    category: 'AI-POWERED RESUME ANALYSIS',
    description:
      'A full-stack application that analyzes resumes against job descriptions, identifies skill gaps and provides relevant insights using TF-IDF and cosine similarity.',
    technologies: ['Python', 'Flask', 'Java', 'Spring Boot', 'React', 'PostgreSQL'],
    github: 'https://github.com/saanvipatakoti06/ResumeIQ'
  },
  {
    number: '02',
    name: 'Back2U',
    category: 'LOST & FOUND MANAGEMENT SYSTEM',
    description:
      'A web-based platform that simplifies lost-and-found reporting, item tracking and claim verification through REST APIs and database integration.',
    technologies: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'AWS EC2'],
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
        <h2>Projects I've <span>built.</span></h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <span>↗</span>
              </div>

              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>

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
                  View on GitHub ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
