import { Link } from 'react-router-dom'
import { projects } from '../data/projects'

function Projects() {
  return (
    <div className="py-12">
      {projects.map((project, index) => (
        <Link
          key={project.slug}
          to={`/projects/${project.slug}`}
          className="project-row block border-b border-purple-deep/10"
        >
          <div className="grid grid-cols-12 items-center py-8 px-6">
            {/* Number or Arrow */}
            {index % 2 === 0 ? (
              <>
                <span className="col-span-1 text-sm text-purple-deep/50">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="col-span-6 font-serif text-3xl md:text-4xl lg:text-5xl text-purple-deep project-title transition-colors">
                  {project.title}
                </h3>
                <span className="col-span-3 text-sm text-purple-deep/60 text-right">
                  {project.category}
                </span>
                <span className="col-span-2 text-right">
                  <span className="project-arrow inline-block text-2xl text-purple-deep/40">
                    &rsaquo;
                  </span>
                </span>
              </>
            ) : (
              <>
                <span className="col-span-1 text-2xl text-purple-deep/40">
                  &lsaquo;
                </span>
                <span className="col-span-2 text-sm text-purple-deep/60">
                  {project.category}
                </span>
                <h3 className="col-span-7 font-serif text-3xl md:text-4xl lg:text-5xl text-purple-deep project-title transition-colors text-right">
                  {project.title}
                </h3>
                <span className="col-span-2 text-right text-sm text-purple-deep/50">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </>
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Projects
