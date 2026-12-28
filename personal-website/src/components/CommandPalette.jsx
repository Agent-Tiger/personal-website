import { useEffect, useRef, useState } from 'react'
import { LINKS, whoami, sections } from '../data'

const CHAI = [
  '      ( (',
  '       ) )',
  '    ........',
  '    |      |]',
  '    \\      /',
  "     `----'",
  'doodh pati chai. strong, sweet, always.',
]

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const open = (url) => window.open(url, '_blank', 'noopener,noreferrer')

/* Each command returns lines to print and optionally an action + close flag. */
const COMMANDS = {
  help: {
    desc: 'list commands',
    run: () => [
      'available commands:',
      ...Object.entries(COMMANDS)
        .filter(([, c]) => !c.hidden)
        .map(([k, c]) => `  ${k.padEnd(10)} ${c.desc}`),
      '',
      'tip: there are a few hidden ones.',
    ],
  },
  whoami: { desc: 'who is this guy', run: () => whoami },
  ls: { desc: 'list sections', run: () => [sections.map((s) => s.id).join('   ')] },
  about: { desc: 'jump to about', go: 'about' },
  work: { desc: 'jump to experience', go: 'work' },
  projects: { desc: 'jump to projects', go: 'projects' },
  writing: { desc: 'jump to writing', go: 'writing' },
  pitches: { desc: 'jump to stock pitches', go: 'pitches' },
  life: { desc: 'interests + languages', go: 'life' },
  cv: { desc: 'open my resume', run: () => { open(LINKS.cv); return ['opening resume…'] } },
  play: {
    desc: 'play king of the hill',
    run: () => { open('https://agent-tiger.github.io/king-of-the-hill/'); return ['loading game…'] },
  },
  contact: { desc: 'send me an email', run: () => { window.location.href = LINKS.email; return ['opening mail…'] } },
  linkedin: { desc: 'linkedin profile', run: () => { open(LINKS.linkedin); return ['opening linkedin…'] } },
  github: { desc: 'github profile', run: () => { open(LINKS.github); return ['opening github…'] } },
  clear: { desc: 'clear the screen', clear: true },
  exit: { desc: 'close this', close: true },
  chai: { hidden: true, run: () => CHAI },
  cats: { hidden: true, run: () => ['8 stray cats. stormy, zuko, yuki and five more.', '=^.^=  =^.^=  =^.^='] },
  'sudo hire hamza': {
    hidden: true,
    run: () => {
      setTimeout(() => { window.location.href = LINKS.email }, 900)
      return ['[sudo] password for recruiter: ********', 'permission granted. opening email…']
    },
  },
  sudo: { hidden: true, run: () => ['nice try. try: sudo hire hamza'] },
  pwd: { hidden: true, run: () => ['/home/hamza/austin/tx'] },
  hello: { hidden: true, run: () => ['salaam! 👋'] },
}

const SUGGEST = ['help', 'projects', 'pitches', 'cv', 'play', 'contact']

export default function CommandPalette({ isOpen, onClose }) {
  const [input, setInput] = useState('')
  const [log, setLog] = useState([{ kind: 'out', text: "type 'help' to see what you can do." }])
  const [history, setHistory] = useState([])
  const [hIdx, setHIdx] = useState(-1)
  const inputRef = useRef(null)
  const logRef = useRef(null)

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 0)
  }, [isOpen])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [log])

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!cmd) return
    setHistory((h) => [cmd, ...h])
    setHIdx(-1)
    setInput('')
    const c = COMMANDS[cmd]
    const echo = { kind: 'in', text: cmd }
    if (!c) {
      setLog((l) => [...l, echo, { kind: 'err', text: `command not found: ${cmd}. try 'help'` }])
      return
    }
    if (c.clear) { setLog([]); return }
    if (c.close) { onClose(); return }
    if (c.go) {
      setLog((l) => [...l, echo, { kind: 'out', text: `cd ~/${c.go}` }])
      onClose()
      setTimeout(() => scrollTo(c.go), 60)
      return
    }
    const out = c.run().map((text) => ({ kind: 'out', text }))
    setLog((l) => [...l, echo, ...out])
  }

  const onKey = (e) => {
    if (e.key === 'Enter') run(input)
    else if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const i = Math.min(hIdx + 1, history.length - 1)
      setHIdx(i); setInput(history[i])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIdx - 1
      setHIdx(Math.max(i, -1)); setInput(i < 0 ? '' : history[i])
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const match = Object.keys(COMMANDS).find((k) => !COMMANDS[k].hidden && k.startsWith(input.trim()))
      if (match && input.trim()) setInput(match)
    }
  }

  if (!isOpen) return null

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="command line"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="palette-bar">
          <span className="dots"><i /><i /><i /></span>
          <span className="palette-title">hamza@hamzau.xyz: ~</span>
          <button className="palette-x" onClick={onClose} aria-label="close">esc</button>
        </div>
        <div className="palette-log" ref={logRef} aria-live="polite">
          {log.map((l, i) => (
            <pre key={i} className={`pl pl-${l.kind}`}>
              {l.kind === 'in' && <span className="prompt">$ </span>}
              {l.text}
            </pre>
          ))}
        </div>
        <div className="palette-input">
          <span className="prompt">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            aria-label="command"
            placeholder="help"
          />
        </div>
        <div className="palette-suggest">
          {SUGGEST.map((s) => (
            <button key={s} className="chip chip-btn" onClick={() => run(s)}>{s}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
