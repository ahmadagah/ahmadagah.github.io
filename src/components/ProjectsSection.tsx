import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { projects } from '../data/projects'

function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 })

  return (
    <section id="projects" className="py-20 px-6">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">Research &amp; Projects</h2>

        <div className="space-y-8">
          {projects.map((project) => (
            <Link
              key={project.slug}
              to={`/project/${project.slug}`}
              className="block group"
            >
              <article className="accent-border-left pl-6 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                  <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-500">{project.year}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">{project.category}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="tag text-xs px-2 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
          <a
            href="https://github.com/ahmadagah"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
          >
            View more on GitHub →
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
