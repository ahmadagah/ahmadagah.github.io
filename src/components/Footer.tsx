import { useScrollAnimation } from '../hooks/useScrollAnimation'

function Footer() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <footer id="contact" className="py-20 px-6 section-alt">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Contact</h2>

        <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          I am currently seeking opportunities in research-focused roles and graduate programs.
          Feel free to reach out if you'd like to discuss research collaborations or opportunities.
        </p>

        <div className="space-y-3 mb-12">
          <a
            href="mailto:agah@pdx.edu"
            className="block text-accent font-medium hover:opacity-80 transition-opacity"
          >
            agah@pdx.edu
          </a>
          <a
            href="https://github.com/ahmadagah"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ahmadagah"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
        </div>

        <div className="pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            © {new Date().getFullYear()} Ahmad Agah
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
