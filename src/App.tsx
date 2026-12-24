import { useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { profile, projects, skillGroups } from './data/profile'

const links = [['About', '#about'], ['Work', '#work'], ['Toolkit', '#toolkit'], ['Beyond', '#beyond'], ['Contact', '#contact']]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSkills, setActiveSkills] = useState('Build')
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Shivam Patel, home"><span className="brand-mark">sp</span><span>SHIVAM<br/>PATEL</span></a>
      <span className="top-note">PORTFOLIO / 2025—26</span>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">{links.map(([label, href], i) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><sup>0{i + 1}</sup>{label}</a>)}</nav>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-meta"><span>SOFTWARE / SYSTEMS / CURIOSITY</span><span>PERSONAL PORTFOLIO</span></div>
        <div className="hero-copy"><p className="eyebrow"><i/> HELLO, I’M SHIVAM</p><h1>Building for<br/><em>what’s next.</em></h1><div className="hero-bottom"><p>Full stack developer interested in the layers<br className="desktop"/> beneath the interface.</p><a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight/></a></div></div>
        <div className="portrait-stage"><div className="portrait-orbit"/><img className="portrait" src="/assets/shivam-portrait.png" alt="Illustrated portrait of Shivam Patel wearing a dark hoodie and headphones"/><span className="portrait-caption">FIG 01 / SHIVAM PATEL</span><span className="portrait-coordinate">PROFILE / 01</span></div>
        <div className="hero-index"><span>01 — 07</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div>
      </section>

      <section className="about section-pad" id="about"><div className="section-tag"><span>01 / THE ENGINEER</span><span className="rule"/></div><div className="about-layout"><h2>Curious about<br/>the <em>whole stack.</em></h2><div className="about-copy"><p className="lead">Software is more interesting when you understand what’s happening underneath it.</p><p>{profile.intro}</p><div className="perspectives"><div><span>A</span><h3>Build</h3><p>Thoughtful interfaces and useful applications.</p></div><div><span>B</span><h3>Understand</h3><p>Networks, systems, and the tradeoffs behind them.</p></div><div><span>C</span><h3>Explore</h3><p>New ideas across infrastructure and AI.</p></div></div><a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">VIEW RESUME <ArrowUpRight size={16}/></a></div></div></section>

      <section className="work section-pad" id="work"><div className="section-tag"><span>02 / SELECTED WORK</span><span className="rule"/><span>FOUR PROJECTS</span></div><div className="work-heading"><h2>Made to be<br/><em>useful.</em></h2><p>A few directions I’ve been building in — from developer tools to safer digital experiences.</p></div><div className="project-list">{projects.map(p => <article className={`project ${p.accent}`} key={p.no}><a className="project-visual" href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} live project`}><span className="project-mark">{p.mark}</span><span className="visual-caption">SHIVAM PATEL / PROJECT {p.no}</span><span className="visual-stamp"><ArrowUpRight/></span></a><div className="project-info"><div className="project-index">{p.no}<span>{p.kind}</span></div><div className="project-detail"><h3><a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></h3><p>{p.description}</p></div><a className="project-arrow" href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.name}`}><ArrowUpRight/></a></div></article>)}</div></section>

      <section className="toolkit section-pad" id="toolkit"><div className="section-tag"><span>03 / TECHNICAL ECOSYSTEM</span><span className="rule"/><span>ALWAYS LEARNING</span></div><div className="tool-layout"><div><h2>Tools for<br/><em>the terrain.</em></h2><p className="tool-intro">A working set of technologies and concepts I use, revisit, and keep learning.</p><div className="skill-tabs" role="tablist" aria-label="Skill groups">{skillGroups.map(group => <button role="tab" aria-selected={activeSkills === group.label} className={activeSkills === group.label ? 'selected' : ''} key={group.label} onClick={() => setActiveSkills(group.label)}>{group.label}</button>)}</div></div><div className="skill-panel" role="tabpanel"><div className="skill-panel-top"><span>0{skillGroups.findIndex(g => g.label === activeSkills) + 1} / {activeSkills.toUpperCase()}</span><span>SELECT A DOMAIN</span></div><div className="skill-cloud">{skillGroups.find(g => g.label === activeSkills)?.items.map((item, i) => <span className={i === 0 ? 'skill-featured' : ''} key={item}>{item}</span>)}</div><p className="skill-note">Exploration topics are ongoing learning areas, not claims of professional expertise.</p></div></div></section>

      <section className="beyond section-pad" id="beyond"><div className="section-tag"><span>04 / BEYOND CODE</span><span className="rule"/><span>OPEN QUESTIONS</span></div><div className="beyond-layout"><h2>Curiosity doesn’t<br/>stop at the <em>application<br/>layer.</em></h2><div className="beyond-copy"><p className="lead">I like finding the mechanisms behind the abstractions.</p><p>How do distributed systems stay reliable? What does a network make possible — and where does it get in the way? How can generative AI fit into software responsibly?</p><div className="topic-list"><span>01 <b>Distributed systems</b></span><span>02 <b>Computer networking</b></span><span>03 <b>Cloud infrastructure</b></span><span>04 <b>Generative AI</b></span></div></div></div></section>

      <section className="contact section-pad" id="contact"><div className="section-tag"><span>05 / ESTABLISH CONNECTION</span><span className="rule"/><span>YOUR TURN</span></div><p className="eyebrow"><i/> OPEN TO GOOD CONVERSATIONS</p><h2>Have something<br/>interesting <em>in mind?</em></h2><a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">LET’S TALK <ArrowUpRight/></a><div className="contact-foot"><span>SHIVAM PATEL<br/>FULL STACK DEVELOPER</span><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={14}/></a><a href={profile.resume} target="_blank" rel="noreferrer">RESUME <ArrowUpRight size={14}/></a><a href="#top">BACK TO TOP <ArrowRight size={14}/></a></div><span>© {new Date().getFullYear()}<br/>BUILT WITH CURIOSITY.</span></div></section>
    </main>
  </>
}

export default App
