import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { portfolioApi } from '../../lib/portfolioApi'
import './PortfolioSections.css'

const SKILL_CATEGORY_COLORS = {
  'AI & Machine Learning': '#2e4cf5',
  'Programming Languages': '#0891b2',
  'Cloud & Databases': '#d97706',
  'Tools & Frameworks': '#059669',
}
const FALLBACK_COLORS = ['#2e4cf5', '#0891b2', '#d97706', '#059669', '#7c3aed', '#e11d48']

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

function SocialLinks({ profile, compact = false }) {
  const socials = [
    { url: profile?.github_url, icon: GithubIcon, label: 'GitHub' },
    { url: profile?.linkedin_url, icon: LinkedinIcon, label: 'LinkedIn' },
    { url: profile?.twitter_url, icon: TwitterIcon, label: 'Twitter' },
    { url: profile?.website_url, icon: Globe, label: 'Website' },
  ].filter((item) => item.url)

  if (socials.length === 0) return null
  return (
    <div className={`pf-socials ${compact ? 'compact' : ''}`}>
      {socials.map(({ url, icon: Icon, label }) => (
        <a key={label} href={url} target="_blank" rel="noreferrer" className="pf-social-btn" title={label}>
          <Icon size={16} />
          <span>{label}</span>
        </a>
      ))}
    </div>
  )
}

export function PortfolioAbout({ profile, about, loading }) {
  if (loading || (!profile && !about)) return null

  const imageUrl = about?.image_url || profile?.profile_image_url
  const taglines = profile?.tagline
    ? profile.tagline.split('|').map((t) => t.trim()).filter(Boolean)
    : []

  return (
    <section className="landing-section pf-section pf-about-section" id="about">
      <header className="landing-section-heading">
        <div>
          <p>ABOUT ME</p>
          <h2>{about?.title || profile?.full_name || 'Meet the Builder'}</h2>
        </div>
        <span>{profile?.bio || 'Engineer & builder behind Veera AI — crafting practical generative AI systems, agents, and full-stack platforms.'}</span>
      </header>

      <div className="pf-about-card">
        <div className="pf-about-visual">
          {imageUrl ? (
            <div className="pf-avatar-frame">
              <img src={imageUrl} alt={profile?.full_name || 'Profile'} loading="lazy" />
            </div>
          ) : (
            <div className="pf-avatar-placeholder"><UserRound size={48} /></div>
          )}

          {profile?.full_name && <h3 className="pf-profile-name">{profile.full_name}</h3>}
          {taglines.length > 0 && (
            <div className="pf-tagline-chips">
              {taglines.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          )}

          <div className="pf-resume-actions">
            {profile?.resume_download_url && (
              <a href={profile.resume_download_url} target="_blank" rel="noreferrer" className="pf-btn pf-btn-primary">
                <Download size={15} /> Download Resume
              </a>
            )}
            {profile?.resume_view_url && (
              <a href={profile.resume_view_url} target="_blank" rel="noreferrer" className="pf-btn pf-btn-outline">
                <Eye size={15} /> View Resume
              </a>
            )}
          </div>

          <SocialLinks profile={profile} compact />
        </div>

        <div className="pf-about-body">
          {about?.description && <p className="pf-about-desc">{about.description}</p>}

          {about?.highlights?.length > 0 && (
            <ul className="pf-highlights">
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
      </div>
    </section>
  )
}

export function PortfolioDetails({ skills, experience, education, certifications, loading }) {
  const [expandedIds, setExpandedIds] = useState(() => new Set())

  if (loading) return null
  const hasSkills = skills?.length > 0
  const hasExperience = experience?.length > 0
  const hasEduOrCerts = education?.length > 0 || certifications?.length > 0
  if (!hasSkills && !hasExperience && !hasEduOrCerts) return null

  const skillCategories = [...new Set(skills.map((s) => s.category || 'General'))]

  function toggleExpand(id) {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <>
      {hasSkills && (
        <section className="landing-section pf-section" id="skills" data-reveal>
          <header className="landing-section-heading">
            <div>
              <p>SKILLS &amp; TECHNOLOGIES</p>
              <h2>Technical stack &amp; expertise</h2>
            </div>
            <span>Core languages, AI frameworks, cloud infrastructure, and engineering tools used across production projects.</span>
          </header>

          <div className="pf-skills-grid">
            {skillCategories.map((cat, idx) => {
              const color = SKILL_CATEGORY_COLORS[cat] || FALLBACK_COLORS[idx % FALLBACK_COLORS.length]
              const catSkills = skills.filter((s) => (s.category || 'General') === cat)
              return (
                <article className="pf-skill-card" key={cat}>
                  <div className="pf-skill-card-head">
                    <span className="pf-skill-dot" style={{ background: color }} />
                    <h3>{cat}</h3>
                    <small>{catSkills.length} skills</small>
                  </div>
                  <div className="pf-skill-list">
                    {catSkills.map((skill) => (
                      <div className="pf-skill-row" key={skill.id || skill.name}>
                        <div className="pf-skill-row-top">
                          <span className="pf-skill-name">
                            {skill.icon_url && <img src={skill.icon_url} alt="" className="pf-skill-icon" />}
                            {skill.name}
                          </span>
                          <span className="pf-skill-pct" style={{ color }}>{skill.proficiency}%</span>
                        </div>
                        <div className="pf-skill-track">
                          <div className="pf-skill-fill" style={{ width: `${Math.min(100, Math.max(0, skill.proficiency || 0))}%`, background: color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      {hasExperience && (
        <section className="landing-section pf-section" id="experience" data-reveal>
          <header className="landing-section-heading">
            <div>
              <p>EXPERIENCE</p>
              <h2>Professional journey</h2>
            </div>
            <span>Roles, responsibilities, and systems built across engineering teams.</span>
          </header>

          <div className="pf-experience-list">
            {experience.map((exp, idx) => {
              const id = exp.id || idx
              const isExpanded = expandedIds.has(id)
              const hasLongDesc = (exp.description?.length || 0) > 180
              const showExpand = hasLongDesc || (exp.technologies?.length > 0 && exp.description)

              return (
                <article className={`pf-exp-card ${isExpanded ? 'expanded' : ''}`} key={id}>
                  <div className="pf-exp-head">
                    <div className="pf-exp-title-group">
                      {exp.company_logo_url ? (
                        <img src={exp.company_logo_url} alt={exp.company} className="pf-exp-logo" loading="lazy" />
                      ) : (
                        <span className="pf-exp-icon"><Briefcase size={18} /></span>
                      )}
                      <div>
                        <h3>{exp.role}</h3>
                        <p className="pf-exp-company">{exp.company}</p>
                      </div>
                    </div>
                    <div className="pf-exp-meta">
                      <span className="pf-exp-date">
                        {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date}
                      </span>
                      {showExpand && (
                        <button
                          type="button"
                          className="pf-exp-toggle"
                          onClick={() => toggleExpand(id)}
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                        >
                          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      )}
                    </div>
                  </div>

                  {exp.description && (
                    <p className="pf-exp-desc">
                      {isExpanded || !hasLongDesc ? exp.description : `${exp.description.slice(0, 180)}…`}
                    </p>
                  )}

                  {exp.technologies?.length > 0 && (
                    <div className="pf-exp-tags">
                      {exp.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                  )}

                  {hasLongDesc && (
                    <button type="button" className="pf-exp-more" onClick={() => toggleExpand(id)}>
                      {isExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      )}

      {hasEduOrCerts && (
        <section className="landing-section pf-section" id="education" data-reveal>
          <header className="landing-section-heading">
            <div>
              <p>EDUCATION &amp; CERTIFICATIONS</p>
              <h2>Academic background &amp; credentials</h2>
            </div>
            <span>Degrees, coursework, and verified professional certifications.</span>
          </header>

          <div className="pf-edu-grid">
            <div className="pf-edu-col">
              <div className="pf-edu-col-head">
                <span className="pf-edu-badge academic"><GraduationCap size={18} /></span>
                <h3>Academic Background</h3>
              </div>
              {education.length > 0 ? (
                <div className="pf-edu-list">
                  {education.map((edu, idx) => (
                    <article className="pf-edu-card" key={edu.id || idx}>
                      <div className="pf-edu-card-top">
                        {edu.logo_url && <img src={edu.logo_url} alt={edu.institution} className="pf-edu-logo" loading="lazy" />}
                        <div>
                          <h4>{edu.degree}</h4>
                          <p className="pf-edu-inst">{edu.institution}</p>
                        </div>
                      </div>
                      {edu.field_of_study && <p className="pf-edu-field">{edu.field_of_study}</p>}
                      <div className="pf-edu-meta-row">
                        <span className="pf-edu-date">{edu.start_date} — {edu.end_date}</span>
                        {edu.grade && <span className="pf-edu-grade">Grade: {edu.grade}</span>}
                      </div>
                      {edu.description && <p className="pf-edu-desc">{edu.description}</p>}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="pf-muted-note">Academic details coming soon.</p>
              )}
            </div>

            <div className="pf-edu-col">
              <div className="pf-edu-col-head">
                <span className="pf-edu-badge cert"><Award size={18} /></span>
                <h3>Professional Certifications</h3>
              </div>
              {certifications.length > 0 ? (
                <div className="pf-edu-list">
                  {certifications.map((cert, idx) => (
                    <article className="pf-cert-card" key={cert.id || idx}>
                      <span className="pf-cert-num">{String(idx + 1).padStart(2, '0')}</span>
                      <div className="pf-cert-body">
                        <div className="pf-cert-top">
                          {cert.image_url && <img src={cert.image_url} alt={cert.title} className="pf-cert-img" loading="lazy" />}
                          <div>
                            <h4>{cert.title}</h4>
                            <p className="pf-cert-issuer">{cert.issuer}</p>
                          </div>
                        </div>
                        <div className="pf-cert-foot">
                          {cert.date && <span className="pf-edu-date">{cert.date}</span>}
                          {cert.credential_url && (
                            <a href={cert.credential_url} target="_blank" rel="noreferrer" className="pf-cert-link">
                              View credential <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="pf-muted-note">Certifications coming soon.</p>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export function PortfolioTeaser({ profile, loading, onNavigate }) {
  if (loading || !profile) return null
  return (
    <section className="landing-section pf-section pf-teaser-section">
      <div className="pf-teaser-card">
        {profile.profile_image_url && (
          <img src={profile.profile_image_url} alt={profile.full_name || 'Profile'} className="pf-teaser-avatar" loading="lazy" />
        )}
        <div className="pf-teaser-copy">
          <p className="pf-teaser-eyebrow">ABOUT ME</p>
          <h2>{profile.full_name}</h2>
          {profile.tagline && <span className="pf-teaser-tagline">{profile.tagline}</span>}
          {profile.bio && <p>{profile.bio}</p>}
        </div>
        <button type="button" className="pf-btn pf-btn-primary pf-teaser-cta" onClick={() => onNavigate('/about')}>
          Explore my full profile <ArrowRight size={16} />
        </button>
      </div>
    </section>
  )
}

export function PortfolioContact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  async function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in your name, email, and message.' })
      return
    }
    setSending(true)
    setStatus({ type: '', message: '' })
    try {
      await portfolioApi.sendContact(form)
      setStatus({ type: 'success', message: 'Message sent! Thanks for reaching out — I will get back to you soon.' })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not send message. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="landing-section pf-section pf-contact-section" id="contact" data-reveal>
      <header className="landing-section-heading">
        <div>
          <p>GET IN TOUCH</p>
          <h2>Let&apos;s connect &amp; collaborate</h2>
        </div>
        <span>Have a question about any of these AI projects, an opportunity, or a collaboration idea? Send a note directly.</span>
      </header>

      <div className="pf-contact-grid">
        <div className="pf-contact-info">
          <h3>Direct details</h3>
          <p>Reach out anytime — whether it&apos;s about Generative AI architecture, full-stack engineering, or consulting.</p>

          <div className="pf-contact-cards">
            {profile?.email && (
              <a href={`mailto:${profile.email}`} className="pf-info-item">
                <span className="pf-info-icon"><Mail size={16} /></span>
                <div>
                  <small>Email</small>
                  <strong>{profile.email}</strong>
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
            {profile?.resume_view_url && (
              <a href={profile.resume_view_url} target="_blank" rel="noreferrer" className="pf-info-item">
                <span className="pf-info-icon"><BookOpen size={16} /></span>
                <div>
                  <small>Resume</small>
                  <strong>View latest CV <ExternalLink size={12} style={{ verticalAlign: 'middle' }} /></strong>
                </div>
              </a>
            )}
          </div>

          <SocialLinks profile={profile} />
        </div>

        <form className="pf-contact-form" onSubmit={handleSubmit}>
          <div className="pf-form-row">
            <label>
              <span>Name *</span>
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </label>
            <label>
              <span>Email *</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </label>
          </div>
          <label>
            <span>Subject</span>
            <input
              type="text"
              placeholder="What is this about?"
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            />
          </label>
          <label>
            <span>Message *</span>
            <textarea
              rows={5}
              required
              placeholder="Write your message..."
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            />
          </label>

          {status.message && (
            <p className={`pf-form-status ${status.type}`} role="status">
              {status.type === 'success' && <CheckCircle2 size={16} />}
              <span>{status.message}</span>
            </p>
          )}

          <button type="submit" className="pf-btn pf-btn-primary pf-submit-btn" disabled={sending}>
            <Send size={15} /> {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}
