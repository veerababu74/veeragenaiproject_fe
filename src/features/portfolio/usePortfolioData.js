import { useEffect, useState } from 'react'
import { portfolioApi } from '../../lib/portfolioApi'

export function usePortfolioData() {
  const [data, setData] = useState({
    profile: null,
    about: null,
    settings: null,
    skills: [],
    experience: [],
    education: [],
    certifications: [],
    loading: true,
    error: false,
  })

  useEffect(() => {
    let cancelled = false
    Promise.allSettled([
      portfolioApi.getProfile(),
      portfolioApi.getAbout(),
      portfolioApi.getSettings(),
      portfolioApi.getSkills(),
      portfolioApi.getExperience(),
      portfolioApi.getEducation(),
      portfolioApi.getCertifications(),
    ]).then(([profile, about, settings, skills, experience, education, certifications]) => {
      if (cancelled) return
      const anyOk = [profile, about, skills, experience, education, certifications].some(
        (res) => res.status === 'fulfilled' && res.value,
      )
      setData({
        profile: profile.status === 'fulfilled' ? profile.value : null,
        about: about.status === 'fulfilled' ? about.value : null,
        settings: settings.status === 'fulfilled' ? settings.value : null,
        skills: skills.status === 'fulfilled' && Array.isArray(skills.value) ? skills.value : [],
        experience: experience.status === 'fulfilled' && Array.isArray(experience.value) ? experience.value : [],
        education: education.status === 'fulfilled' && Array.isArray(education.value) ? education.value : [],
        certifications: certifications.status === 'fulfilled' && Array.isArray(certifications.value) ? certifications.value : [],
        loading: false,
        error: !anyOk,
      })
    })
    return () => { cancelled = true }
  }, [])

  return data
}
