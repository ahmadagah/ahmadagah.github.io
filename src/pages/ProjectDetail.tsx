import { useParams, Link, Navigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { projects } from '../data/projects'

function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { theme, toggleTheme } = useTheme()
  const project = projects.find(p => p.slug === slug)
  const currentIndex = projects.findIndex(p => p.slug === slug)

  if (!project) {
    return <Navigate to="/" replace />
  }

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0f0f0f] transition-colors duration-300">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/95 dark:bg-[#0f0f0f]/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <nav className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="text-lg font-medium text-gray-900 dark:text-white link-accent"
            >
              Ahmad Agah
            </Link>

            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
              >
                ← Back
              </Link>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Content */}
      <main className="pt-20">
        <article className="max-w-3xl mx-auto px-6 py-12">
          {/* Header */}
          <header className="mb-10">
            <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-500 mb-4">
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white mb-6">
              {project.title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {project.description}
            </p>
          </header>

          {/* Technologies */}
          <section className="mb-10">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="tag"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Highlights */}
          <section className="mb-10">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Key Highlights</h2>
            <ul className="space-y-3">
              {project.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-600 dark:text-gray-400"
                >
                  <span className="text-accent mt-0.5">–</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Links */}
          {project.github && (
            <section className="mb-10">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
              >
                View on GitHub →
              </a>
            </section>
          )}
        </article>

        {/* Navigation */}
        <nav className="border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-3xl mx-auto px-6 py-8 flex justify-between">
            {prevProject ? (
              <Link
                to={`/project/${prevProject.slug}`}
                className="group text-gray-600 dark:text-gray-400"
              >
                <span className="text-sm text-gray-500 dark:text-gray-500 block mb-1">Previous</span>
                <span className="font-medium group-hover:text-accent transition-colors">{prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                to={`/project/${nextProject.slug}`}
                className="group text-right text-gray-600 dark:text-gray-400"
              >
                <span className="text-sm text-gray-500 dark:text-gray-500 block mb-1">Next</span>
                <span className="font-medium group-hover:text-accent transition-colors">{nextProject.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </nav>

        {/* Footer */}
        <footer className="border-t border-gray-200 dark:border-gray-800 py-8">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-sm text-gray-500 dark:text-gray-500">
              © {new Date().getFullYear()} Ahmad Agah
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default ProjectDetail
