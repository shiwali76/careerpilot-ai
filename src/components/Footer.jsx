import { Compass, Github, Linkedin, Twitter } from 'lucide-react'

const columns = [
  {
    title: 'Product',
    links: ['Features', 'How it works', 'Pricing', 'Changelog'],
  },
  {
    title: 'Resources',
    links: ['Resume guide', 'ATS glossary', 'Interview bank', 'Career blog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact', 'Privacy'],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-grad-primary">
                <Compass size={16} className="text-white" strokeWidth={2.5} />
              </span>
              <span className="font-display font-semibold text-ink-50">
                CareerPilot <span className="grad-text">AI</span>
              </span>
            </div>
            <p className="text-sm text-ink-400 max-w-xs leading-relaxed">
              An honest second opinion on your resume — before a recruiter or
              an applicant-tracking system forms one for you.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg glass text-ink-200 hover:text-white hover:border-violet-400/50 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-medium text-ink-50 mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-ink-400 hover:text-violet-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-400 font-mono">© {new Date().getFullYear()} CareerPilot AI. All rights reserved.</p>
          <p className="text-xs text-ink-400 font-mono">Built for people who'd rather know now than get rejected later.</p>
        </div>
      </div>
    </footer>
  )
}
