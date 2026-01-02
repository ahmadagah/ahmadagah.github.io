import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="min-h-[70vh]">
      {/* About Header */}
      <section className="border-b border-purple-deep/10 py-12 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* Text Content */}
          <div className="space-y-8">
            <p className="text-sm text-purple-deep/50 uppercase tracking-wider">
              So... Tell me about u
            </p>

            <div className="space-y-4">
              <p className="text-2xl md:text-3xl text-purple-deep leading-relaxed">
                Hi, I'm{' '}
                <span className="underline decoration-purple-accent decoration-2 underline-offset-4">
                  Ahmad
                </span>
                ,
              </p>
              <p className="text-2xl md:text-3xl text-purple-deep leading-relaxed">
                I'm an{' '}
                <span className="underline decoration-purple-accent decoration-2 underline-offset-4">
                AI/ML Engineer with an M.S. in CS,
                </span>{' '}
                focused on
              </p>
              <p className="text-2xl md:text-3xl text-purple-deep leading-relaxed">
                building software for{' '}
                <span className="underline decoration-purple-accent decoration-2 underline-offset-4">
                  startups and businesses
                </span>
                .
              </p>
            </div>

            <div className="pt-8 space-y-4">
              <p className="text-sm text-purple-deep/50 uppercase tracking-wider">
                What do u actually do though?
              </p>
              <p className="text-lg md:text-xl text-purple-deep leading-relaxed">
                I{' '}
                <span className="underline decoration-purple-accent decoration-2 underline-offset-4">
                  &lt;3
                </span>{' '}
                user research yet also i am
              </p>
              <p className="text-lg md:text-xl text-purple-deep leading-relaxed">
                drawn to creating inclusive{' '}
                <span className="underline decoration-purple-accent decoration-2 underline-offset-4">
                  UI/UX
                </span>{' '}
                experiences,
              </p>
              <p className="text-lg md:text-xl text-purple-deep leading-relaxed">
                i bring a unique blend of both!.
              </p>
            </div>
          </div>

          {/* Decorative Illustration */}
          <div className="flex justify-center items-center">
            <svg
              viewBox="0 0 300 350"
              className="w-full max-w-sm h-auto"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Abstract face/person */}
              <ellipse cx="150" cy="180" rx="80" ry="100" fill="none" stroke="#2D1B4E" strokeWidth="2" />

              {/* Eye */}
              <ellipse cx="130" cy="150" rx="15" ry="10" fill="none" stroke="#2D1B4E" strokeWidth="2" />
              <circle cx="130" cy="150" r="5" fill="#7C5BA3" />

              {/* Eye */}
              <ellipse cx="170" cy="150" rx="15" ry="10" fill="none" stroke="#2D1B4E" strokeWidth="2" />
              <circle cx="170" cy="150" r="5" fill="#7C5BA3" />

              {/* Smile */}
              <path d="M130 200 Q150 220 170 200" fill="none" stroke="#2D1B4E" strokeWidth="2" strokeLinecap="round" />

              {/* Hair decorations */}
              <path d="M80 120 Q60 80 90 60 Q120 40 150 50" fill="none" stroke="#2D1B4E" strokeWidth="2" strokeLinecap="round" />
              <path d="M220 120 Q240 80 210 60 Q180 40 150 50" fill="none" stroke="#2D1B4E" strokeWidth="2" strokeLinecap="round" />

              {/* Floating elements - representing design thinking */}
              {/* Laptop */}
              <rect x="30" y="50" width="40" height="25" rx="2" fill="none" stroke="#2D1B4E" strokeWidth="2" />
              <rect x="25" y="75" width="50" height="5" rx="1" fill="#2D1B4E" />

              {/* Hearts */}
              <path d="M250 80 Q255 70 260 80 Q265 70 270 80 Q270 95 260 105 Q250 95 250 80" fill="#7C5BA3" />
              <path d="M240 120 Q243 114 246 120 Q249 114 252 120 Q252 128 246 134 Q240 128 240 120" fill="#7C5BA3" opacity="0.6" />

              {/* Accessibility icon */}
              <circle cx="260" cy="180" r="15" fill="none" stroke="#2D1B4E" strokeWidth="2" />
              <circle cx="260" cy="172" r="4" fill="#2D1B4E" />
              <path d="M260 178 L260 190 M255 182 L265 182 M256 195 L260 188 L264 195" stroke="#2D1B4E" strokeWidth="2" strokeLinecap="round" />

              {/* Mobile phone */}
              <rect x="30" y="250" width="25" height="45" rx="3" fill="none" stroke="#2D1B4E" strokeWidth="2" />
              <circle cx="42" cy="287" r="3" fill="#7C5BA3" />

              {/* Pencil */}
              <path d="M250 250 L270 270 L268 275 L248 255 Z" fill="#2D1B4E" />
              <path d="M248 255 L245 260 L250 262 L248 255" fill="#7C5BA3" />

              {/* Sparkles */}
              <path d="M200 40 L203 48 L210 50 L203 52 L200 60 L197 52 L190 50 L197 48 Z" fill="#7C5BA3" />
              <path d="M280 220 L282 225 L287 226 L282 228 L280 233 L278 228 L273 226 L278 225 Z" fill="#7C5BA3" opacity="0.6" />
            </svg>
          </div>
        </div>
      </section>

      {/* Skills/Focus Areas */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-sm text-purple-deep/50 uppercase tracking-wider mb-8">
            What I focus on
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-purple-deep">Accessible Design</h3>
              <p className="text-purple-deep/70">
                Creating inclusive experiences that work for everyone, following WCAG guidelines and beyond.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-purple-deep">Education Tech</h3>
              <p className="text-purple-deep/70">
                Designing intuitive learning platforms that make education engaging and effective.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-purple-deep">User Research</h3>
              <p className="text-purple-deep/70">
                Understanding users deeply through interviews, testing, and data-driven insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-purple-deep/10 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl text-purple-deep mb-6">
            Interested in working together?
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-purple-deep text-white hover:bg-purple-accent transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
