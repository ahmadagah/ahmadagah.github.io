import { useScrollAnimation } from '../hooks/useScrollAnimation'

function AboutSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="about" className="py-20 px-6">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {/* Section header */}
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">About</h2>

        <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            I am a computer science researcher with expertise in machine learning and artificial intelligence.
            My work focuses on bridging the gap between neural representations and symbolic reasoning systems.
          </p>

          <p>
            Currently pursuing my Master of Science in Computational Science at Portland State University,
            I am experienced in end-to-end ML model development, deep learning, and computer vision,
            with a focus on implementing research ideas into practical applications.
          </p>

          <p>
            My research centers on what I call the <em className="text-accent not-italic font-medium">Latent-to-Logic Gap</em>—the divide between
            continuous neural representations and the explicit structures required for causal reasoning,
            counterfactual explanation, and reliable planning in safety-critical systems.
          </p>
        </div>

        {/* Education */}
        <div className="mt-12">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Education</h3>
          <div className="space-y-4">
            <div className="accent-border-left pl-4 transition-colors">
              <p className="font-medium text-gray-900 dark:text-white">MS Computational Science</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Portland State University</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">Expected March 2026</p>
            </div>
            <div className="accent-border-left pl-4 transition-colors">
              <p className="font-medium text-gray-900 dark:text-white">Bachelor in Finance</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Savitribai Phule Pune University</p>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="mt-10">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Languages</h3>
          <p className="text-gray-600 dark:text-gray-400">
            English, Pashto, Persian (Native/Bilingual) · Turkish (Limited)
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
