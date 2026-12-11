import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CircuitBoard,
  Download,
  Eye,
  Globe,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from 'lucide-react'
import '../landing/LandingPage.css'
import PortfolioChatbot from './PortfolioChatbot'
import { PortfolioContact, PortfolioDetails } from './PortfolioSections'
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
  const name = profile?.full_name
  const heroImage = profile?.profile_image_url || about?.image_url
  const taglines = profile?.tagline
    ? profile.tagline.split('|').map((t) => t.trim()).filter(Boolean)
    : []

  const socials = [
    { url: profile?.github_url, icon: GithubIcon, label: 'GitHub' },
    { url: profile?.linkedin_url, icon: LinkedinIcon, label: 'LinkedIn' },
    { url: profile?.twitter_url, icon: TwitterIcon, label: 'Twitter' },
    { url: profile?.website_url, icon: Globe, label: 'Website' },
  ].filter((item) => item.url)

  return (
    <main className="landing-page about-page">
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
          <a href="#about">Story</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="about-nav-actions">
          <button type="button" className="about-nav-home" onClick={() => onNavigate('/')}>
            <ArrowLeft size={15} /> Home
          </button>
          {authenticated ? (
            <button type="button" className="about-nav-primary" onClick={onOpenWorkspace}>
              Open workspace <ArrowRight size={15} />
            </button>
          ) : (
            <>
              <button type="button" onClick={onLogin}>Sign in</button>
              <button type="button" className="about-nav-primary" onClick={onRegister}>
                Register <ArrowRight size={15} />
              </button>
            </>
          )}
        </div>
      </nav>

      {portfolio.loading && (
        <div className="about-status"><Sparkles size={22} /> Loading profile…</div>
      )}

      {!portfolio.loading && portfolio.error && (
        <div className="about-status about-status-error">
          <h2>Profile is temporarily unavailable</h2>
          <p>The portfolio service did not respond. Please try again in a moment.</p>
          <button type="button" onClick={() => window.location.reload()}>Try again</button>
        </div>
      )}

      {!portfolio.loading && !portfolio.error && (
        <>
          <section className="about-hero">
            <div className="about-hero-glow" aria-hidden="true" />
            <div className="about-hero-inner">
              <div className="about-hero-copy">
                <p className="about-hero-eyebrow"><Sparkles size={14} /> ABOUT THE BUILDER</p>
                <h1>{name || 'Veera AI'}</h1>
                {taglines.length > 0 && (
                  <div className="about-hero-tags">
                    {taglines.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                )}
                {profile?.bio && <p className="about-hero-lead">{profile.bio}</p>}

                <div className="about-hero-actions">
                  {profile?.resume_view_url && (
                    <a href={profile.resume_view_url} target="_blank" rel="noreferrer" className="about-hero-btn primary">
                      <Eye size={16} /> View Resume
                    </a>
                  )}
                  {profile?.resume_download_url && (
                    <a href={profile.resume_download_url} target="_blank" rel="noreferrer" className="about-hero-btn secondary">
                      <Download size={16} /> Download Resume
                    </a>
                  )}
                  <button
                    type="button"
                    className="about-hero-btn secondary"
                    onClick={() => (authenticated ? onOpenWorkspace() : onNavigate('/'))}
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
                {heroImage ? (
                  <div className="about-hero-portrait">
                    <img src={heroImage} alt={name || 'Profile'} />
                  </div>
                ) : (
                  <div className="about-hero-portrait placeholder"><UserRound size={64} /></div>
                )}
              </div>
            </div>
          </section>

          <section className="about-stats-bar" aria-label="Profile highlights">
            <div>
              <Layers3 size={18} />
              <strong>{skills.length}+</strong>
              <span>Technical skills</span>
            </div>
            <div>
              <Briefcase size={18} />
              <strong>{experience.length}</strong>
              <span>Professional roles</span>
            </div>
            <div>
              <Award size={18} />
              <strong>{certifications.length}</strong>
              <span>Certifications</span>
            </div>
            <div>
              <MapPin size={18} />
              <strong>{profile?.location || 'India'}</strong>
              <span>Based in</span>
            </div>
          </section>

          <section className="landing-section pf-section about-story-section" id="about">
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
