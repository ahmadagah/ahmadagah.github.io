function Contact() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full">
        <div className="text-center space-y-8">
          <h1 className="font-serif text-4xl md:text-5xl text-purple-deep">
            Let's Connect
          </h1>
          <p className="text-lg text-purple-deep/70 max-w-md mx-auto">
            Have a project in mind? Want to collaborate on making education more accessible? I'd love to hear from you.
          </p>
        </div>

        <div className="mt-16 space-y-8">
          {/* Email */}
          <a
            href="mailto:maya@mayarodriguez.design"
            className="project-row block border-y border-purple-deep/10 py-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-purple-deep/50 uppercase tracking-wider">
                Email
              </span>
              <span className="font-serif text-2xl md:text-3xl text-purple-deep project-title">
                maya@mayarodriguez.design
              </span>
              <span className="project-arrow text-2xl text-purple-deep/40">
                &rsaquo;
              </span>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/mayarodriguez"
            target="_blank"
            rel="noopener noreferrer"
            className="project-row block border-b border-purple-deep/10 py-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-purple-deep/50 uppercase tracking-wider">
                LinkedIn
              </span>
              <span className="font-serif text-2xl md:text-3xl text-purple-deep project-title">
                /in/mayarodriguez
              </span>
              <span className="project-arrow text-2xl text-purple-deep/40">
                &rsaquo;
              </span>
            </div>
          </a>

          {/* Dribbble */}
          <a
            href="https://dribbble.com/mayarodriguez"
            target="_blank"
            rel="noopener noreferrer"
            className="project-row block border-b border-purple-deep/10 py-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-purple-deep/50 uppercase tracking-wider">
                Dribbble
              </span>
              <span className="font-serif text-2xl md:text-3xl text-purple-deep project-title">
                @mayarodriguez
              </span>
              <span className="project-arrow text-2xl text-purple-deep/40">
                &rsaquo;
              </span>
            </div>
          </a>
        </div>

        {/* Decorative element */}
        <div className="mt-16 flex justify-center">
          <svg
            viewBox="0 0 100 60"
            className="w-32 h-auto"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Envelope */}
            <rect x="10" y="15" width="80" height="45" rx="3" fill="none" stroke="#2D1B4E" strokeWidth="2" />
            <path d="M10 15 L50 40 L90 15" fill="none" stroke="#2D1B4E" strokeWidth="2" strokeLinecap="round" />
            {/* Hearts */}
            <path d="M45 5 Q48 0 51 5 Q54 0 57 5 Q57 12 51 18 Q45 12 45 5" fill="#7C5BA3" />
            <path d="M60 8 Q62 5 64 8 Q66 5 68 8 Q68 12 64 16 Q60 12 60 8" fill="#7C5BA3" opacity="0.6" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default Contact
