import { useEffect, useRef } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  CircuitBoard,
  Download,
  FileText,
  Globe,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from 'lucide-react'
import AiLoader from '../../components/AiLoader'
import '../landing/LandingPage.css'
import PortfolioChatbot from './PortfolioChatbot'
import { PortfolioContact, PortfolioDetails } from './PortfolioSections'
import { StatCard, Typewriter } from './motion'
import { useRevealOnScroll } from './useMotion'
import { usePortfolioData } from './usePortfolioData'
import './AboutPage.css'

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

export default function AboutPage({ authenticated = false, onLogin, onRegister, onOpenWorkspace, onNavigate }) {
  const portfolio = usePortfolioData()
  const { profile, about, skills, experience, education, certifications } = portfolio
  const ready = !portfolio.loading && !portfolio.error
  const progressRef = useRef(null)
  const heroRef = useRef(null)

  const name = profile?.full_name
  const heroImage = profile?.profile_image_url || about?.image_url
  const resumeView = profile?.resume_view_url || profile?.resume_download_url || ''
  const hasResume = Boolean(resumeView)
  const tagline = profile?.tagline || 'Generative AI Engineer | Python | LangChain & RAG'
  const letters = (name || 'Veera AI').split('')

  const socials = [
    { url: profile?.github_url, icon: GithubIcon, label: 'GitHub' },
    { url: profile?.linkedin_url, icon: LinkedinIcon, label: 'LinkedIn' },
    { url: profile?.twitter_url, icon: TwitterIcon, label: 'Twitter' },
    { url: profile?.website_url, icon: Globe, label: 'Website' },
  ].filter((item) => item.url)

  useRevealOnScroll(ready)

  // Reading progress bar: writes straight to the DOM so scrolling never re-renders the page.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? window.scrollY / max : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Honour links such as /about#about once the sections exist.
  useEffect(() => {
    if (!ready || !window.location.hash) return undefined
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return undefined
    const timer = setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
    return () => clearTimeout(timer)
  }, [ready])

  function handleHeroMove(event) {
    const hero = heroRef.current
    if (!hero) return
    const rect = hero.getBoundingClientRect()
    hero.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    hero.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <main className="landing-page about-page">
      <div className="about-progress" ref={progressRef} aria-hidden="true" />

      <nav className="about-nav" aria-label="About page navigation">
        <a
          href="/"
          className="about-brand"
          onClick={(event) => { event.preventDefault(); onNavigate('/') }}
        >
          <span><CircuitBoard size={20} /></span>
          {name || 'Veera AI'}
        </a>
        <div className="about-nav-links">
          <a
            href="/#projects"
            className="about-nav-projects"
            onClick={(event) => { event.preventDefault(); onNavigate('/#projects') }}
          >
            <Layers3 size={14} /> Projects
          </a>
          <a href="#about">Story</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
          <a
            href="/#blog"
            onClick={(event) => { event.preventDefault(); onNavigate('/#blog') }}
          >
            Blog
          </a>
        </div>
        <div className="about-nav-actions">
          {ready && hasResume && (
            <a
              href={resumeView}
              target="_blank"
              rel="noopener noreferrer"
              className="about-nav-resume"
            >
              <FileText size={15} /> <span className="about-nav-resume-label">Resume</span>
            </a>
          )}
          {authenticated ? (
            <button type="button" className="about-nav-primary" onClick={onOpenWorkspace}>
              <span className="about-nav-primary-label">Open workspace</span> <ArrowRight size={15} />
            </button>
          ) : (
            <>
              <button type="button" className="about-nav-signin" onClick={onLogin}>Sign in</button>
              <button type="button" className="about-nav-primary" onClick={onRegister}>
                <span className="about-nav-primary-label">Register</span> <ArrowRight size={15} />
              </button>
            </>
          )}
        </div>
      </nav>

      {portfolio.loading && (
        <AiLoader
          variant="panel"
          messages={[
            'Loading profile…',
            'Fetching experience & skills…',
            'Preparing your story…',
          ]}
        />
      )}

      {!portfolio.loading && portfolio.error && (
        <div className="about-status about-status-error">
          <h2>Profile is temporarily unavailable</h2>
          <p>The portfolio service did not respond. Please try again in a moment.</p>
          <button type="button" onClick={() => window.location.reload()}>Try again</button>
        </div>
      )}

      {ready && (
        <>
          <section className="about-hero" ref={heroRef} onMouseMove={handleHeroMove}>
            <div className="about-hero-dots" aria-hidden="true" />
            <div className="about-orb orb-a" aria-hidden="true" />
            <div className="about-orb orb-b" aria-hidden="true" />

            <div className="about-hero-inner">
              <div className="about-hero-copy">
                <p className="about-hero-eyebrow"><Sparkles size={14} /> ABOUT THE BUILDER</p>
                <h1 className="about-name" aria-label={name || 'Veera AI'}>
                  {letters.map((ch, i) => (
                    <span key={i} style={{ '--i': i }} aria-hidden="true">{ch === ' ' ? '\u00A0' : ch}</span>
                  ))}
                </h1>
                <p className="about-typed-line">
                  <Typewriter source={tagline} className="about-typed" />
                </p>
                {profile?.bio && <p className="about-hero-lead">{profile.bio}</p>}

                <div className="about-hero-actions">
                  {hasResume && (
                    <a href={resumeView} target="_blank" rel="noopener noreferrer" className="about-hero-btn primary">
                      <FileText size={16} /> See My Resume
                    </a>
                  )}
                  {profile?.resume_download_url && (
                    <a href={profile.resume_download_url} target="_blank" rel="noopener noreferrer" className="about-hero-btn secondary">
                      <Download size={16} /> Download PDF
                    </a>
                  )}
                  <button
                    type="button"
                    className="about-hero-btn secondary"
                    onClick={() => (authenticated ? onOpenWorkspace() : onNavigate('/#projects'))}
                  >
                    {authenticated ? 'Explore GenAI Workspace' : 'Explore GenAI Projects'} <ArrowRight size={16} />
                  </button>
                </div>

                {socials.length > 0 && (
                  <div className="about-hero-socials">
                    {socials.map(({ url, icon: Icon, label }) => (
                      <a key={label} href={url} target="_blank" rel="noreferrer">
                        <Icon /> <span>{label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="about-hero-visual">
                <div className="about-portrait-wrap">
                  <div className="about-portrait-ring" aria-hidden="true" />
                  {heroImage ? (
                    <div className="about-hero-portrait">
                      <img src={heroImage} alt={name || 'Profile'} />
                    </div>
                  ) : (
                    <div className="about-hero-portrait placeholder"><UserRound size={64} /></div>
                  )}
                  <span className="about-chip chip-a">Azure AI</span>
                  <span className="about-chip chip-e">Python</span>
                  <span className="about-chip chip-g">Agentic AI</span>
                  <span className="about-chip chip-f">FastAPI</span>
                  <span className="about-chip chip-b">LangGraph</span>
                  <span className="about-chip chip-c">RAG</span>
                  <span className="about-chip chip-d">MCP</span>
                </div>
                <div className="about-mobile-chips" aria-hidden="true">
                  <span className="about-chip">Azure AI</span>
                  <span className="about-chip">Python</span>
                  <span className="about-chip">Agentic AI</span>
                  <span className="about-chip">FastAPI</span>
                  <span className="about-chip">LangGraph</span>
                  <span className="about-chip">RAG</span>
                  <span className="about-chip">MCP</span>
                </div>
              </div>
            </div>
          </section>

          <section className="about-stats-bar" aria-label="Profile highlights">
            <StatCard icon={Layers3} value={skills.length} suffix="+" label="Technical skills" delay={0} />
            <StatCard icon={Briefcase} value={experience.length} label="Professional roles" delay={120} />
            <StatCard icon={Award} value={certifications.length} label="Certifications" delay={240} />
            <StatCard icon={MapPin} value={profile?.location || 'India'} label="Based in" delay={360} />
          </section>

          {hasResume && (
            <section className="about-resume-banner" data-reveal>
              <div className="about-resume-icon"><FileText size={26} /></div>
              <div>
                <h2>Want the full story on paper?</h2>
                <p>Open my latest resume for complete experience, skills, and certifications.</p>
              </div>
              <div className="about-resume-actions">
                <a href={resumeView} target="_blank" rel="noopener noreferrer" className="about-hero-btn primary">
                  <FileText size={16} /> See My Resume
                </a>
                {profile?.resume_download_url && (
                  <a href={profile.resume_download_url} target="_blank" rel="noopener noreferrer" className="about-hero-btn secondary">
                    <Download size={16} /> Download
                  </a>
                )}
              </div>
            </section>
          )}

          <section id="about" className="landing-section pf-section about-story-section" data-reveal>
            <header className="landing-section-heading">
              <div>
                <p>MY STORY</p>
                <h2>{about?.title || 'Background & impact'}</h2>
              </div>
              <span>How I design, build, and ship production Generative AI and full-stack engineering systems.</span>
            </header>

            <div className="about-story-card">
              {about?.description && <p className="pf-about-desc">{about.description}</p>}

              {about?.highlights?.length > 0 && (
                <ul className="about-highlights-grid">
                  {about.highlights.map((item, idx) => (
                    <li key={idx}>
                      <Sparkles size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pf-info-grid">
                {profile?.email && (
                  <a href={`mailto:${profile.email}`} className="pf-info-item">
                    <span className="pf-info-icon"><Mail size={16} /></span>
                    <div>
                      <small>Email</small>
                      <strong>{profile.email}</strong>
                    </div>
                  </a>
                )}
                {profile?.phone && (
                  <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="pf-info-item">
                    <span className="pf-info-icon"><Phone size={16} /></span>
                    <div>
                      <small>Phone</small>
                      <strong>{profile.phone}</strong>
                    </div>
                  </a>
                )}
                {profile?.location && (
                  <div className="pf-info-item">
                    <span className="pf-info-icon"><MapPin size={16} /></span>
                    <div>
                      <small>Location</small>
                      <strong>{profile.location}</strong>
                    </div>
                  </div>
                )}
              </div>

              {hasResume && (
                <div className="about-story-resume">
                  <a href={resumeView} target="_blank" rel="noopener noreferrer" className="about-hero-btn primary">
                    <FileText size={16} /> See My Resume
                  </a>
                  {profile?.resume_download_url && (
                    <a href={profile.resume_download_url} target="_blank" rel="noopener noreferrer" className="about-hero-btn secondary about-story-resume-dl">
                      <Download size={16} /> Download Resume
                    </a>
                  )}
                </div>
              )}
            </div>
          </section>

          <PortfolioDetails
            skills={skills}
            experience={experience}
            education={education}
            certifications={certifications}
            loading={portfolio.loading}
          />
          <PortfolioContact profile={profile} />
        </>
      )}

      <footer className="about-footer">
        <span>© {new Date().getFullYear()} {name || 'Veera AI'}. Built with Veera AI.</span>
        <button type="button" onClick={() => onNavigate('/')}>Back to home <ArrowRight size={14} /></button>
      </footer>

      <PortfolioChatbot settings={portfolio.settings} />
    </main>
  )
}
