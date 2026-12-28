import { useEffect, useState, useCallback } from 'react'
import longhornsLogo from './assets/longhorns.png'
import { LINKS, education, current, previous, projects, writing, interests, languages, plates } from './data'
import Field from './components/Field'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Section from './components/Section'
import Plate from './components/Plate'
import ExperienceList from './components/ExperienceList'
import ProjectCard from './components/ProjectCard'
import WritingList from './components/WritingList'
import PitchTable from './components/PitchTable'
import CommandPalette from './components/CommandPalette'
import { GitHubIcon, LinkedInIcon, XIcon, InstagramIcon } from './components/Icons'
import './App.css'
import './plus.css'

function TagGrid({ items }) {
  return (
    <div className="words">
      {items.map((item, i) => (
        <span key={item.label}>
          <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>{i < items.length - 1 ? ', ' : ''}
        </span>
      ))}
    </div>
  )
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => {
    const h = (e) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(e.target.tagName)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  return (
    <div className="app">
      <div className="grain" aria-hidden="true" />
      <Field />
      <Hero onOpenPalette={openPalette} />
      <Nav />

      <main className="main">
        <Section id="about" title="cat about.txt">
          <div className="education-block">
            <img src={longhornsLogo} alt="UT Austin" className="edu-logo-img" />
            <div className="edu-text">
              <div className="edu-degree">{education.degree}</div>
              <div className="edu-school">{education.school}</div>
              <div className="edu-detail">{education.detail}</div>
            </div>
          </div>
        </Section>

        <Plate scene="corridor" caption={plates.work} align="right" />

        <Section id="work" title="ls ~/work --current">
          <ExperienceList items={current} live />
          <a href={LINKS.cv} download className="cv-button">↓ download cv</a>

          <h3 className="sub-title"><span className="prompt">$</span> ls ~/work --previous</h3>
          <ExperienceList items={previous} />
        </Section>

        <Plate scene="ring" caption={plates.projects} />

        <Section id="projects" title="ls ~/projects">
          <div className="rows">
            {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
        </Section>

        <Section id="writing" title="ls ~/writing">
          <WritingList items={writing} />
        </Section>

        <Plate scene="market" caption={plates.pitches} />

        <Section id="pitches" title="cat pitches.csv">
          <PitchTable />
        </Section>

        <Section id="life" title="cat interests.txt">
          <TagGrid items={interests} />
          <h3 className="sub-title"><span className="prompt">$</span> cat languages.txt</h3>
          <TagGrid items={languages} />
        </Section>

        <div className="talk">
          <a href={LINKS.email} data-scene="talk" aria-label="email hamza" />
        </div>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <a href={LINKS.email} className="say-hello">say hello →</a>
          <div className="footer-links">
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="linkedin"><LinkedInIcon /></a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="github"><GitHubIcon /></a>
            <a href={LINKS.x} target="_blank" rel="noopener noreferrer" aria-label="x"><XIcon /></a>
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="instagram"><InstagramIcon /></a>
          </div>
        </div>
        <div className="footer-hint">
          press <kbd>/</kbd> for the command line
        </div>
      </footer>

      <CommandPalette isOpen={paletteOpen} onClose={closePalette} />
    </div>
  )
}
