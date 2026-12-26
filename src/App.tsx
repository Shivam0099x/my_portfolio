import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Menu, MoveUpRight, X } from 'lucide-react'
import { explorations, profile, projects, skillGroups } from './data/profile'

const AvatarScene = lazy(() => import('./AvatarScene'))
const SkillScene = lazy(() => import('./SkillScene'))

const navigation = [
  { number: '01', label: 'About', href: '#about' },
  { number: '02', label: 'Projects', href: '#work' },
  { number: '03', label: 'Skills', href: '#skills' },
  { number: '04', label: 'Explore', href: '#explore' },
  { number: '05', label: 'Contact', href: '#contact' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeGroup, setActiveGroup] = useState(0)
  const [avatarSceneActive, setAvatarSceneActive] = useState(false)
  const [skillsSceneActive, setSkillsSceneActive] = useState(false)

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
    nodes.forEach((node) => observer.observe(node))
    const skillsScene = document.querySelector('.skills-visual')
    const heroScene = document.querySelector('.hero')
    const heroSceneObserver = new IntersectionObserver((entries) => {
      setAvatarSceneActive(entries.some((entry) => entry.isIntersecting))
    }, { rootMargin: '180px' })
    if (heroScene) heroSceneObserver.observe(heroScene)
    const sceneObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setSkillsSceneActive(true)
        sceneObserver.disconnect()
      }
    }, { rootMargin: '160px' })
    if (skillsScene) sceneObserver.observe(skillsScene)

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--scroll-progress', `${max > 0 ? window.scrollY / max * 100 : 0}%`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      heroSceneObserver.disconnect()
      sceneObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return <>
    <div className="reading-line" aria-hidden="true" />
    <a className="skip-link" href="#main">Skip to content</a>

    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Shivam Patel home"><span className="wordmark-icon">sp</span><span className="wordmark-name">SHIVAM PATEL<small>DEVELOPER / BUILDER</small></span></a>
      <span className="header-coordinate">PORTFOLIO — 2026</span>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
        {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}><sup>{item.number}</sup>{item.label}</a>)}
      </nav>
    </header>

    <main id="main">
      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-intro">
          <p className="eyebrow"><span className="status-light"/> FULL STACK DEVELOPER <span className="eyebrow-divider">/</span> DEVOPS + GEN AI</p>
          <h1>Curiosity<br/>in <em>motion.</em></h1>
          <div className="hero-foot">
            <p>I build useful software and follow the questions that lead underneath it.</p>
            <a className="circle-arrow" href="#about" aria-label="Scroll to introduction"><ArrowDown/></a>
          </div>
        </div>
        <div className="avatar-wrap" aria-hidden="true"><div className="avatar-coordinate">FIG. 01 <span>PERSONAL AVATAR</span></div>{avatarSceneActive ? <Suspense fallback={<div className="avatar-fallback"><img src="/assets/shivam-avatar-3d.png" alt=""/></div>}><AvatarScene/></Suspense> : <img className="avatar-fallback" src="/assets/shivam-avatar-3d.png" alt=""/>}<div className="avatar-caption"><span>SOFTWARE</span><i/><span>SYSTEMS</span><i/><span>INTELLIGENCE</span></div></div>
        <img className="sr-only" src="/assets/shivam-avatar-3d.png" alt="3D-styled portrait avatar of Shivam Patel in a black hoodie and headphones" />
        <div className="hero-bottomline"><span>BASED IN BHOPAL, INDIA</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div>
        <a className="resume-tab" href={profile.resume} target="_blank" rel="noreferrer">RESUME <ArrowUpRight size={14}/></a>
      </section>

      <section className="intro section-light" id="about">
        <div className="section-rail reveal"><span>01 / ABOUT</span><span className="rail-line"/><span>THE ENGINEER</span></div>
        <div className="intro-layout">
          <div className="intro-title reveal"><p className="mini-label">A LITTLE CONTEXT</p><h2>I like to know<br/>what’s <em>underneath.</em></h2></div>
          <div className="intro-copy reveal"><p className="intro-lead">Software gets more interesting when you understand the systems it depends on.</p><p>{profile.intro}</p><div className="intro-signature"><span className="signature-mark">SP</span><span>SHIVAM PATEL<small>FULL STACK DEVELOPER</small></span></div></div>
        </div>
        <div className="intro-stripe reveal"><span>BUILD WITH INTENTION</span><span>UNDERSTAND THE SYSTEM</span><span>STAY CURIOUS <ArrowUpRight size={14}/></span></div>
      </section>

      <section className="work section-dark" id="work">
        <div className="section-rail reveal"><span>02 / SELECTED WORK</span><span className="rail-line"/><span>2024 — 2026</span></div>
        <div className="work-heading reveal"><div><p className="mini-label">A FEW THINGS I’VE MADE</p><h2>Software with<br/><em>a point of view.</em></h2></div><p className="work-deck">Different problems, different shapes.<br/>Every project starts with something<br/>real to make easier.</p></div>
        <div className="project-stack">{projects.map((project) => <article className={`project-row project-${project.tone} reveal`} key={project.no}>
          <a className="project-art" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
            <span className="project-art-grid"/><span className="project-art-index">PROJECT {project.no}</span><span className="project-emblem">{project.mark}</span><span className="project-art-ring ring-one"/><span className="project-art-ring ring-two"/><span className="project-launch"><MoveUpRight size={19}/></span>
          </a>
          <div className="project-copy"><div className="project-topline"><span>{project.no}</span><span>{project.kind}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><a className="project-visit" href={project.url} target="_blank" rel="noreferrer">VISIT PROJECT <ArrowUpRight size={15}/></a></div>
        </article>)}</div>
      </section>

      <section className="skills-section section-light" id="skills">
        <div className="section-rail reveal"><span>03 / TOOLKIT</span><span className="rail-line"/><span>LEARN BY BUILDING</span></div>
        <div className="skills-heading reveal"><div><p className="mini-label">TOOLS I REACH FOR</p><h2>My kind of<br/><em>infrastructure.</em></h2></div><p>From application interfaces to the systems they run on, here’s what I’ve worked with and what I’m learning next.</p></div>
        <div className="skills-layout">
          <div className="skills-visual reveal">{skillsSceneActive && <Suspense fallback={null}><SkillScene/></Suspense>}<div className="skills-visual-label"><span>THE STACK IS A SYSTEM</span><span>INTERACT / EXPLORE</span></div><div className="skills-legend"><span><i className="legend-violet"/> APPLICATIONS</span><span><i className="legend-cyan"/> INFRASTRUCTURE</span><span><i className="legend-amber"/> INTELLIGENCE</span></div></div>
          <div className="skills-content reveal"><div className="skill-switcher" role="tablist" aria-label="Skill categories">{skillGroups.map((group, index) => <button key={group.label} role="tab" aria-selected={activeGroup === index} aria-controls="skills-panel" id={`skill-tab-${index}`} onClick={() => setActiveGroup(index)}>{group.label}<span>0{index + 1}</span></button>)}</div>
            <div className="skills-panel" id="skills-panel" role="tabpanel" aria-labelledby={`skill-tab-${activeGroup}`} key={activeGroup}><div className="skills-panel-heading"><span>{skillGroups[activeGroup].kicker}</span><span>{String(skillGroups[activeGroup].skills.length).padStart(2, '0')} SKILLS</span></div><div className="skill-cloud">{skillGroups[activeGroup].skills.map((skill, index) => <span className={index < 3 ? 'skill-chip skill-chip-lead' : 'skill-chip'} key={skill} style={{ '--skill-order': index } as React.CSSProperties}>{skill}</span>)}</div><p className="skills-footnote">The full-stack list is drawn from my resume. DevOps and AI topics are areas I’m developing further.</p></div>
          </div>
        </div>
      </section>

      <section className="explore section-dark" id="explore">
        <div className="section-rail reveal"><span>04 / BEYOND CODE</span><span className="rail-line"/><span>OPEN QUESTIONS</span></div>
        <div className="explore-heading reveal"><p className="mini-label">CURIOSITY DOESN’T STOP AT THE APPLICATION LAYER</p><h2>There’s always<br/>another <em>layer.</em></h2><p className="explore-deck">I’m interested in the quiet machinery behind the products we use: how systems communicate, where they fail, and how intelligence can make them more useful.</p></div>
        <div className="explore-list">{explorations.map((item) => <div className="explore-item reveal" key={item.index}><span className="explore-index">{item.index}</span><h3>{item.name}</h3><p>{item.note}</p><span className="explore-arrow"><ArrowUpRight size={18}/></span></div>)}</div>
        <div className="explore-endnote reveal"><span>KEEP ASKING WHY.</span><span>KEEP BUILDING WHAT’S USEFUL. <span className="endnote-star">✳</span></span></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-rail reveal"><span>05 / SAY HELLO</span><span className="rail-line"/><span>OPEN CHANNEL</span></div>
        <div className="contact-main reveal"><p className="mini-label">GOOD IDEAS START WITH A CONVERSATION</p><h2>Let’s make<br/>something <em>matter.</em></h2><p className="contact-copy">Have a project, a question, or a problem worth thinking through? I’m one message away.</p><a className="whatsapp-cta" href={profile.whatsapp} target="_blank" rel="noreferrer"><span className="whatsapp-icon">↗</span><span>MESSAGE ME ON WHATSAPP<small>+91 81036 58140 · Usually the quickest way to reach me</small></span><ArrowUpRight className="cta-arrow"/></a></div>
        <footer className="site-footer"><a className="footer-name" href="#top">SHIVAM PATEL<span>FULL STACK DEVELOPER</span></a><div className="footer-links"><a href={`mailto:${profile.email}`}>EMAIL <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13}/></a><a href={profile.resume} target="_blank" rel="noreferrer">RESUME <ArrowUpRight size={13}/></a><a href="#top">BACK TO TOP <ArrowUpRight size={13}/></a></div><span className="footer-year">© {new Date().getFullYear()}<br/>MADE WITH CURIOSITY.</span></footer>
      </section>
    </main>
  </>
}

export default App
