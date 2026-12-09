import { useEffect, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { portfolioData } from '../data/portfolioData'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (!selectedProject) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / SELECTED WORK"
          title="Growth work across"
          highlight="real businesses."
          description="A selection of dealership, automotive, and regional brand work—from campaign support to social content systems."
        />

        <div className="projects-bento-grid">
          {portfolioData.projects.map((project, index) => (
            <article
              className={`bento-card project-card ${['euler-smart-solution', 'choudhary-tractor'].includes(project.id) ? 'project-card-featured' : ''}`}
              key={project.id}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="project-image-button"
                aria-label={`View ${project.name} case study`}
              >
                {project.image ? (
                  <img src={project.image} alt={`${project.name} campaign`} loading="lazy" decoding="async" />
                ) : (
                  <span className="project-image-fallback">{project.name}</span>
                )}
                <span className="project-image-index mono">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-open-icon"><ArrowUpRight size={17} /></span>
              </button>

              <div className="project-card-content">
                <p className="mono project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-services">
                  {(project.services || []).slice(0, 3).map((service) => (
                    <span key={service}>{service}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null)
          }}
        >
          <article className="project-modal bento-card" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button type="button" className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">
              <X size={20} />
            </button>
            {selectedProject.image && (
              <img className="project-modal-image" src={selectedProject.image} alt={`${selectedProject.name} campaign`} />
            )}
            <div className="project-modal-copy">
              <p className="mono project-category">{selectedProject.category}</p>
              <h2 id="project-modal-title">{selectedProject.name}</h2>
              <p>{selectedProject.description}</p>
              <div className="project-services">
                {(selectedProject.services || []).map((service) => <span key={service}>{service}</span>)}
              </div>
              <a className="btn btn-primary" href="#contact" onClick={() => setSelectedProject(null)}>
                Discuss a similar project <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        </div>
      )}
    </section>
  )
}
