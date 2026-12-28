import { useEffect, useState, useCallback } from 'react'
import longhornsLogo from './assets/longhorns.png'
import { LINKS, education, current, previous, projects, writing, interests, languages, plates } from './data'
import { corridor, ring, market, particleText } from './art/scenes'
import DotArt from './components/DotArt'
import Cursor from './components/Cursor'
import Ticker from './components/Ticker'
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

const talk = particleText("let's talk.")

function TagGrid({ items }) {
  return (
    <div className="tag-grid">
      {items.map((item) => (
        <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="tag">
          {item.label}
        </a>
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
      <Cursor />
      <Hero onOpenPalette={openPalette} />
      <Ticker />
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
          <p className="prose">
            i got into markets at 13 and lost money on a penny stock pump-and-dump. since then i&apos;ve
            tried to learn how investing actually works: pitching stocks, researching companies for
            funds, and building ai tools that do the first pass of research for me. long term i want
            to invest in founders, then fund opportunities for kids from places like the one i grew up in.
          </p>
        </Section>

        <Plate scene={corridor} caption={plates.work} align="right" />

        <Section id="work" title="ls ~/work --current">
          <ExperienceList items={current} live />
          <a href={LINKS.cv} download className="cv-button">↓ download cv</a>

          <h3 className="sub-title"><span className="prompt">$</span> ls ~/work --previous</h3>
          <ExperienceList items={previous} />
        </Section>

        <Plate scene={ring} caption={plates.projects} />

        <Section id="projects" title="ls ~/projects">
          <div className="projects">
            {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
        </Section>

        <Section id="writing" title="ls ~/writing">
          <WritingList items={writing} />
        </Section>

        <Plate scene={market} caption={plates.pitches} />

        <Section id="pitches" title="cat pitches.csv">
          <PitchTable />
        </Section>

        <Section id="life" title="cat interests.txt">
          <TagGrid items={interests} />
          <h3 className="sub-title"><span className="prompt">$</span> cat languages.txt</h3>
          <TagGrid items={languages} />
        </Section>

        <a href={LINKS.email} className="talk" aria-label="email hamza">
          <DotArt scene={talk} />
          <span className="talk-hint">hover to scatter · click to email</span>
        </a>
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
          press <kbd>/</kbd> for the command line · built by hamza with react + vite
        </div>
      </footer>

      <CommandPalette isOpen={paletteOpen} onClose={closePalette} />
    </div>
  )
}
