import { useScrollAnimation } from '../hooks/useScrollAnimation'

const experiences = [
  {
    title: 'Technical Lab Assistant',
    company: 'Portland State University',
    period: '2023 – Present',
    description: [
      'Explained programming concepts to CS162, CS163, CS299, and CS302 students',
      'Implemented object-oriented designs using Java, C++, and Python',
      'Assisted students in troubleshooting coding errors during projects',
    ],
  },
  {
    title: 'Course Grader',
    company: 'Portland State University',
    period: '2023 – Present',
    description: [
      'Evaluated student assignments for CS162/CS163/CS299/CS302',
      'Provided constructive feedback to enhance student understanding',
      'Assisted in developing grading rubrics aligned with course objectives',
    ],
  },
  {
    title: 'External Auditor',
    company: 'Crowe Horwath',
    period: '2020 – 2021',
    description: [
      'Conducted financial audits ensuring compliance with regulations',
      'Prepared comprehensive audit reports with recommendations',
      'Evaluated internal controls over financial reporting systems',
    ],
  },
]

function ExperienceSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 })

  return (
    <section id="experience" className="py-20 px-6 section-alt">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="accent-border-left pl-6 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                <h3 className="font-medium text-gray-900 dark:text-white">{exp.title}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-500">{exp.period}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{exp.company}</p>
              <ul className="space-y-1">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                    <span className="text-gray-400 dark:text-gray-600 mt-1">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
