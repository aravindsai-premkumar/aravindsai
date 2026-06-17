import { useState, useEffect, useRef, type ReactNode } from 'react'
import './App.css'

/* ────────────────────────────────────────────
   Hooks
   ──────────────────────────────────────────── */

function useScrollReveal(threshold = 0.15) {
  const nodeRef = useRef<Element | null>(null)

  const setRef = (node: Element | null) => {
    if (node === nodeRef.current) return
    nodeRef.current = node
  }

  useEffect(() => {
    const el = nodeRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal--visible')
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return setRef
}

function useScrolled(offset = 60) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}

/* ────────────────────────────────────────────
   Icons (inline SVGs)
   ──────────────────────────────────────────── */

const LinkedInIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const MailIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const DownloadIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

const ChevronDownIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

/* ────────────────────────────────────────────
   Data
   ──────────────────────────────────────────── */

const skills = [
  { category: 'Languages', items: ['Swift', 'Objective-C', 'Dart', 'TypeScript', 'JavaScript'] },
  { category: 'Frameworks', items: ['React Native', 'Expo', 'Flutter', 'iOS SDK', 'AFNetworking', 'Axios'] },
  { category: 'Databases & Storage', items: ['SQLite', 'Core Data', 'Secure Enclave'] },
  { category: 'Tools & Practices', items: ['Git', 'REST APIs', 'UI/UX Principles', 'Agile', 'Code Review'] },
]

const stats = [
  { number: '10+', label: 'Years Experience' },
  { number: '15+', label: 'Apps Delivered' },
  { number: '4', label: 'Platforms' },
  { number: '20+', label: 'Team Members Mentored' },
]

const experience = [
  {
    period: 'May 2021 – Present',
    role: 'Tech Lead',
    company: 'AES Technologies (India) Pvt. Ltd',
    highlights: [
      'Lead architecture and delivery of multiple mobile applications across iOS, React Native, and Flutter platforms',
      'Spearheaded complex native iOS applications: Hospital Management System, Video KYC, Healthcare Service App, News App, and MyRupia',
      'Engineered scalable React Native/Expo apps for Dish2Door, KeppelElectric, SouthStarRail, and multiple educational institutions',
      'Developed Flutter applications including GIJON-Expense Manager and e-commerce grocery app',
      'Mentor developers, conduct code reviews, and enforce coding standards',
    ],
  },
  {
    period: 'Mar 2017 – Dec 2020',
    role: 'Senior iOS App Developer',
    company: 'Happy Sanz Tech',
    highlights: [
      'Designed and implemented native iOS features for FairXL, NutBox, and Mangala Traders social commerce app',
      'Built and maintained Flutter cross-platform applications like SkillExPro',
      'Collaborated with cross-functional teams to define requirements and deploy App Store updates',
    ],
  },
  {
    period: 'Apr 2016 – Feb 2017',
    role: 'Team Lead',
    company: 'nPlus Technologies',
    highlights: [
      'Managed and mentored a 5-member development team overseeing end-to-end mobile product delivery',
      'Led development of "TaxiAppz" — a high-scale taxi service application solving complex routing problems',
      'Implemented i18n features supporting multiple languages across different countries',
      'Conducted code refactoring, defect resolution, and performance tuning',
    ],
  },
  {
    period: 'Dec 2013 – Apr 2016',
    role: 'iOS Developer',
    company: 'AES Technologies (India) Pvt. Ltd',
    highlights: [
      'Developed native iOS applications for government projects ensuring high security and compliance',
      'Contributed to successful delivery of NSWNMA, UFUQ, Trimove, Texila, and MissingLink',
      'Focused on scalable architecture and clean code practices',
    ],
  },
]

const projects = [
  {
    name: 'Hospital Management System',
    tech: 'iOS (Native)',
    description: 'Complex native iOS application for hospital operations management, patient records, and staff coordination.',
  },
  {
    name: 'Video KYC Tool',
    tech: 'iOS (Native)',
    description: 'Secure video-based KYC verification tool with real-time identity validation and compliance features.',
  },
  {
    name: 'Dish2Door',
    tech: 'React Native / Expo',
    description: 'Food delivery marketplace connecting restaurants with customers, featuring real-time order tracking.',
  },
  {
    name: 'TaxiAppz',
    tech: 'iOS (Native)',
    description: 'High-scale taxi service application with real-time routing, multiple language support, and ride management.',
  },
  {
    name: 'FairXL',
    tech: 'iOS (Native)',
    description: 'Feature-rich iOS application with complex UI interactions and robust backend integration.',
  },
  {
    name: 'GIJON-Expense Manager',
    tech: 'Flutter',
    description: 'Cross-platform expense tracking and management application with intuitive dashboards.',
  },
  {
    name: 'School Management Systems',
    tech: 'React Native',
    description: 'Multi-tenant school management platforms for CS Academy, Vani Vidyalaya, G Global School, and more.',
  },
  {
    name: 'MyRupia',
    tech: 'iOS (Native)',
    description: 'Financial services application with secure transaction handling and user management.',
  },
]

const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: 'Sri Ramakrishna Mission Vidhyalaya College of Arts and Science',
    year: '2012 – 2015',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Sri Ramakrishna Mission Vidhyalaya College of Arts and Science',
    year: '2009 – 2012',
  },
]

const certifications = [
  'iOS Developer Professional Certification — Meta',
  'Flutter Development using Dart — AppBrewery',
]

/* ────────────────────────────────────────────
   Components
   ──────────────────────────────────────────── */

function Section({
  id,
  alt,
  children,
  className = '',
}: {
  id?: string
  alt?: boolean
  children: ReactNode
  className?: string
}) {
  const ref = useScrollReveal()

  return (
    <section
      id={id}
      ref={ref}
      className={`section${alt ? ' section--alt' : ''} reveal${className ? ` ${className}` : ''}`}
    >
      {children}
    </section>
  )
}

function SectionHeader({
  tag,
  title,
  subtitle,
}: {
  tag: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="section__header">
      <span className="section__tag">{tag}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

/* ── Navigation ───────────────────────────── */

function Nav() {
  const scrolled = useScrolled(60)
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#about" className="nav__logo">
          Aravind Sai
        </a>
        <button
          className={`nav__toggle ${menuOpen ? 'nav__toggle--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

/* ── Hero ─────────────────────────────────── */

function Hero() {
  return (
    <section id="about" className="hero">
      <div className="hero__blob" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Senior Mobile Application Developer
        </div>

        <h1 className="hero__name">
          <span className="hero__greeting">Hi, I'm</span>
          Aravind Sai P
        </h1>

        <p className="hero__tagline">
          Tech Lead with <strong>10+ years</strong> of experience designing and delivering
          mobile applications across <strong>iOS, React Native, and Flutter</strong>.
        </p>

        <p className="hero__summary">
          Results-driven engineer with proven expertise across the entire software
          development lifecycle. Adept at leading teams, resolving complex technical
          challenges, and delivering scalable solutions for healthcare, e-commerce,
          transportation, and education.
        </p>

        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">
            <MailIcon /> Get in Touch
          </a>
          <a href="/AravindSai_Resume.pdf" className="btn btn--outline" download>
            <DownloadIcon /> Resume
          </a>
          <a
            href="https://linkedin.com/in/aravindsai"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline"
          >
            <LinkedInIcon /> LinkedIn
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <a href="#skills" aria-label="Scroll down">
          <ChevronDownIcon />
        </a>
      </div>
    </section>
  )
}

/* ── Divider ──────────────────────────────── */

function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <div className="divider__line" />
    </div>
  )
}

/* ── Stats ────────────────────────────────── */

function Stats() {
  const ref = useScrollReveal()

  return (
    <section ref={ref} className="section section--flush reveal">
      <div className="section__inner">
        <div className="stats__grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-card__number">{stat.number}</div>
              <div className="stat-card__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Skills ───────────────────────────────── */

function Skills() {
  return (
    <Section id="skills">
      <div className="section__inner">
        <SectionHeader
          tag="Expertise"
          title="Skills & Technologies"
          subtitle="Core technologies and tools I work with across the mobile development stack."
        />
        <div className="skills__grid">
          {skills.map((group) => (
            <div key={group.category} className="skill-card">
              <h3 className="skill-card__category">{group.category}</h3>
              <div className="skill-card__items">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-card__chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Experience ───────────────────────────── */

function Experience() {
  return (
    <Section id="experience" alt>
      <div className="section__inner">
        <SectionHeader
          tag="Career"
          title="Work Experience"
          subtitle="Over a decade of progressive experience in mobile application development and team leadership."
        />
        <div className="timeline">
          {experience.map((exp, idx) => (
            <div key={idx} className="timeline__item">
              <div className="timeline__marker" />
              <div className="timeline__card">
                <div className="timeline__meta">
                  <span className="timeline__period">{exp.period}</span>
                  <span className="timeline__company">{exp.company}</span>
                </div>
                <h3 className="timeline__role">{exp.role}</h3>
                <ul className="timeline__highlights">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Projects ─────────────────────────────── */

function Projects() {
  return (
    <Section id="projects">
      <div className="section__inner">
        <SectionHeader
          tag="Portfolio"
          title="Key Projects"
          subtitle="Selected applications I've architected and delivered across industries."
        />
        <div className="projects__grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-card__header">
                <h3 className="project-card__name">{project.name}</h3>
                <span className="project-card__tech">{project.tech}</span>
              </div>
              <p className="project-card__description">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ── Education ────────────────────────────── */

function Education() {
  return (
    <Section id="education" alt>
      <div className="section__inner">
        <SectionHeader
          tag="Background"
          title="Education & Certifications"
        />
        <div className="edu__grid">
          <div className="edu__card">
            <h3>Education</h3>
            <ul className="edu__list">
              {education.map((edu, idx) => (
                <li key={idx} className="edu__item">
                  <strong>{edu.degree}</strong>
                  <span>{edu.institution}</span>
                  <span className="edu__year">{edu.year}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="edu__card">
            <h3>Certifications</h3>
            <ul className="edu__list">
              {certifications.map((cert, idx) => (
                <li key={idx} className="edu__item">
                  <span className="edu__cert">{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ── Contact ──────────────────────────────── */

function Contact() {
  return (
    <Section id="contact" className="contact">
      <div className="section__inner">
        <SectionHeader
          tag="Connect"
          title="Get In Touch"
          subtitle="I'm always open to discussing new opportunities, collaborations, or ideas."
        />
        <div className="contact__cards">
          <a href="mailto:aravindsai.premkumar@gmail.com" className="contact__card">
            <div className="contact__icon">
              <MailIcon size={22} />
            </div>
            <div>
              <strong>Email</strong>
              <span>aravindsai.premkumar@gmail.com</span>
            </div>
          </a>
          <a href="tel:+918344481044" className="contact__card">
            <div className="contact__icon">
              <PhoneIcon size={22} />
            </div>
            <div>
              <strong>Phone</strong>
              <span>+91 83444 81044</span>
            </div>
          </a>
          <a
            href="https://linkedin.com/in/aravindsai"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card"
          >
            <div className="contact__icon">
              <LinkedInIcon size={22} />
            </div>
            <div>
              <strong>LinkedIn</strong>
              <span>linkedin.com/in/aravindsai</span>
            </div>
          </a>
        </div>
      </div>
    </Section>
  )
}

/* ── Footer ───────────────────────────────── */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>&copy; {new Date().getFullYear()} Aravind Sai P. Built with React + Vite.</p>
        <div className="footer__links">
          <a href="https://linkedin.com/in/aravindsai" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="mailto:aravindsai.premkumar@gmail.com">Email</a>
          <a href="/AravindSai_Resume.pdf" download>Resume</a>
        </div>
      </div>
    </footer>
  )
}

/* ────────────────────────────────────────────
   App
   ──────────────────────────────────────────── */

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Divider />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
