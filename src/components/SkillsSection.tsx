import { useScrollAnimation } from '../hooks/useScrollAnimation'

const skills = {
  'Programming': ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'C'],
  'Machine Learning': ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Deep Learning', 'Computer Vision', 'NLP'],
  'Infrastructure': ['AWS', 'Google Cloud', 'Docker', 'Linux', 'CI/CD'],
  'Research': ['Causal Inference', 'Representation Learning', 'World Models', 'Neuro-Symbolic AI'],
}

function SkillsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 })

  return (
    <section id="skills" className="py-20 px-6">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">Skills</h2>

        <div className="space-y-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-sm font-medium text-accent mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="tag"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
