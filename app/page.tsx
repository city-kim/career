import { AboutSection } from '@/components/portfolio/about-section'
import { ContactSection } from '@/components/portfolio/contact-section'
import { PortfolioFooter } from '@/components/portfolio/portfolio-footer'
import { ProfileSection } from '@/components/portfolio/profile-section'
import {
  FeaturedProjectsSection,
  ProjectsSection,
} from '@/components/portfolio/projects-section'
import { ResultsSection } from '@/components/portfolio/results-section'
import { SkillsSection } from '@/components/portfolio/skills-section'

export default function HomePage() {
  return (
    <div className="paper-site relative isolate overflow-clip">
      <main className="portfolio-home" id="portfolio-content" tabIndex={-1}>
        <ProfileSection />
        <ResultsSection />
        <AboutSection />
        <SkillsSection />
        <FeaturedProjectsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </div>
  )
}
