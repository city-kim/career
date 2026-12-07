import { Github, Linkedin, Mail } from 'lucide-react'
import { SectionHeading } from './shared'

export function ContactSection() {
  return (
    <section className="portfolio-section pb-16 sm:pb-20" id="contact">
      <SectionHeading>연락처</SectionHeading>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <a
          className="text-link inline-flex min-h-11 items-center gap-2 font-medium"
          href="mailto:nkdevil@naver.com"
        >
          <Mail size={18} aria-hidden="true" /> Email
        </a>
        <a
          className="text-link inline-flex min-h-11 items-center gap-2 font-medium"
          href="https://github.com/city-kim"
        >
          <Github size={18} aria-hidden="true" /> GitHub
        </a>
        <a
          className="text-link inline-flex min-h-11 items-center gap-2 font-medium"
          href="https://www.linkedin.com/in/%EC%B0%AC%ED%83%9C-%EA%B9%80-9469bb274/"
        >
          <Linkedin size={18} aria-hidden="true" /> LinkedIn
        </a>
      </div>
    </section>
  )
}
