import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, ExternalLink, Award, Code2, Cpu, Database, Cloud, Shield, Bot, Layers3, X, Menu } from 'lucide-react';
import portrait from '../assets/portrait.jpg';
import IntroReactor from '../components/IntroReactor';
import { projects, projectCategories, certifications } from '../data/portfolioData';

const icons = { 'MACHINE LEARNING': BrainIcon, IoT: Cpu, ROBOTICS: Bot, AWS: Cloud, CYBERSECURITY: Shield };
function BrainIcon({size=18}) { return <Database size={size}/>; }

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['ABOUT','#about'],['PROJECTS','#projects'],['SKILLS','#skills'],['CERTIFICATIONS','#certifications'],['CONTACT','#contact']];
  return <header className="site-nav">
    <a href="#home" className="brand"><span className="brand-mark">SN</span><span>SARTHAK<span className="brand-last"> / NIMBALKAR</span><small>ENGINEERING × DATA × INTELLIGENCE</small></span></a>
    <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    <nav className={open?'nav-links nav-open':'nav-links'}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-cta" href="https://github.com/nimbalkarsarthak18-dot" target="_blank" rel="noreferrer"><Github size={15}/> GITHUB</a></nav>
  </header>;
}

function ProjectCard({project,index,onOpen}) {
  const Icon=icons[project.category] || Layers3;
  return <motion.article className="project-card" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay:(index%5)*.045}} whileHover={{y:-9,rotateX:2,rotateY:-2}} onClick={()=>onOpen(project)}>
    <div className={'project-art art-'+project.visual}>
      <div className="art-grid"/><div className="art-orbit"/><div className="art-orbit art-orbit-two"/>
      <span className="art-code">{project.id.toUpperCase()} / PROJECT FILE</span>
      <div className="art-symbol"><Icon size={42} strokeWidth={1.1}/></div>
      <span className="art-category">{project.category}</span>
    </div>
    <div className="project-card-body">
      <div className="project-status"><span className={project.kind==='REPOSITORY'?'status-dot live':'status-dot concept'}/>{project.status}</div>
      <h3>{project.title}</h3><p>{project.summary}</p>
      <div className="project-stack">{project.stack.split(' · ').map(t=><span key={t}>{t}</span>)}</div>
      <div className="project-card-foot"><span>VIEW PROJECT <ArrowUpRight size={15}/></span>{project.repo?<a href={project.repo} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} aria-label="Open GitHub repository"><Github size={17}/></a>:<span className="repo-pending">REPO NOT PUBLISHED</span>}</div>
    </div>
  </motion.article>;
}

function ProjectDetails({project,onClose}) {
  if(!project) return null;
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
    <motion.div className="project-modal" initial={{opacity:0,y:28,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:18}} onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}><X/></button>
      <span className="eyebrow">{project.category} / {project.id}</span><h2>{project.title}</h2><p>{project.summary}</p>
      <div className="modal-stack">{project.stack.split(' · ').map(t=><span key={t}>{t}</span>)}</div>
      <div className="modal-note"><b>PROJECT STATUS</b><span>{project.status}</span><small>{project.kind==='REPOSITORY'?'A GitHub repository is available for this project.':'This is included as project work, prototype, research or concept. It is not presented as a published GitHub codebase.'}</small></div>
      {project.repo&&<a className="button-primary" href={project.repo} target="_blank" rel="noreferrer"><Github size={17}/> OPEN GITHUB REPOSITORY <ArrowUpRight size={16}/></a>}
    </motion.div>
  </motion.div>;
}

function SectionHead({number,label,title,sub}) {
  return <div className="section-heading"><div className="section-kicker">{number} / {label}<span/></div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>;
}

export default function Portfolio() {
  const [introVisible,setIntroVisible]=useState(true);
  useEffect(()=>{ const timer=window.setTimeout(()=>setIntroVisible(false),6200); return ()=>window.clearTimeout(timer); },[]);
  const [active,setActive]=useState('ALL');
  const [selected,setSelected]=useState(null);
  const [showAllCerts,setShowAllCerts]=useState(false);
  const filtered=useMemo(()=>active==='ALL'?projects:projects.filter(p=>p.category===active),[active]);
  const visibleCerts=showAllCerts?certifications:certifications.slice(0,9);
  const repoCount=projects.filter(p=>p.repo).length;
  return <>
    <AnimatePresence>
      {introVisible && <motion.div className="cinematic-intro cinematic-intro-3d" initial={{opacity:1}} exit={{opacity:0,scale:1.04,filter:'blur(16px)'}} transition={{duration:1.15,ease:[.76,0,.24,1]}}>
        <IntroReactor />
        <div className="intro-grid"/>
        <div className="intro-scan"/>
        <div className="intro-particles" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i} style={{left:`${(i*47+9)%100}%`,top:`${(i*31+7)%100}%`,animationDelay:`${i*.13}s`,animationDuration:`${3+(i%5)*.7}s`}}/>)}</div>
        <div className="intro-corner intro-corner-tl">SN / PORTFOLIO SYSTEM</div><div className="intro-corner intro-corner-br">INDIA · 2026 — 2027 / ONLINE</div>
        <div className="intro-core">
          <motion.div className="intro-monogram" initial={{scale:.35,opacity:0,rotateY:180,filter:'blur(12px)'}} animate={{scale:1,opacity:1,rotateY:0,filter:'blur(0px)'}} transition={{duration:1.45,ease:[.16,1,.3,1]}}>SN</motion.div>
          <motion.div className="intro-overline" initial={{opacity:0,letterSpacing:'8px'}} animate={{opacity:1,letterSpacing:'3px'}} transition={{delay:.65,duration:.8}}>ENGINEERING × TECHNOLOGY × INTELLIGENCE</motion.div>
          <motion.h1 initial={{opacity:0,y:55,scale:.94,filter:'blur(18px)'}} animate={{opacity:1,y:0,scale:1,filter:'blur(0px)'}} transition={{delay:1.15,duration:1.25,ease:[.16,1,.3,1]}}>SARTHAK <span>NIMBALKAR</span></motion.h1>
          <motion.p initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1.65,duration:.7}}>IDENTITY SCAN / INITIALIZED.</motion.p>
          <motion.div className="intro-progress" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}><i/></motion.div>
          <motion.button className="intro-enter" onClick={()=>setIntroVisible(false)} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:2.2}}>ENTER PORTFOLIO <ArrowUpRight size={15}/></motion.button>
        </div>
        <div className="intro-bottomline"><span>IDENTITY SCAN IN PROGRESS</span><span>HOLOGRAPHIC PROFILE / VERIFIED</span></div>
      </motion.div>}
    </AnimatePresence>
    <Header/>
    <main>
      <section className="hero-section" id="home">
        <div className="hero-copy">
          <div className="availability"><i/> OPEN TO INTERNSHIPS · PROJECTS · COLLABORATION</div>
          <div className="hero-index">PORTFOLIO / 2026 — 2027</div>
          <h1>BUILDING<br/><span>BEYOND</span><br/>THE <em>ORDINARY.</em></h1>
          <p className="hero-intro">I'm <strong>Sarthak Nimbalkar</strong> — an engineering student exploring the intersection of <b>Data Science, Machine Learning, AWS, AI, IoT and Robotics.</b> I turn ideas into practical systems, experiments and digital experiences.</p>
          <div className="hero-actions"><a className="button-primary" href="#projects">EXPLORE PROJECTS <ArrowUpRight size={17}/></a><a className="button-ghost" href="https://github.com/nimbalkarsarthak18-dot" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB PROFILE</a></div>
          <div className="hero-focus"><span>FOCUS</span><b>DATA & AI</b><b>CLOUD</b><b>CONNECTED SYSTEMS</b><b>ROBOTICS</b></div>
        </div>
        <div className="hero-stage">
          <div className="hero-stage-frame"><div className="stage-crosshair cross-a"/><div className="stage-crosshair cross-b"/><div className="stage-ring ring-a"/><div className="stage-ring ring-b"/><div className="stage-ring ring-c"/>
            <div className="portrait-shell"><img src={portrait} alt="Sarthak Nimbalkar"/></div>
            <div className="stage-label label-top"><small>IDENTITY / 001</small><b>THE BUILDER</b></div><div className="stage-label label-bottom"><small>LIVE SYSTEM</small><b>IDEAS → IMPLEMENTATION</b></div>
            <div className="stage-coordinates">19°N / 74°E<br/>INDIA · MH</div>
          </div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a>
        <div className="hero-side-note">CREATIVE TECHNOLOGY / ENGINEERING / 3D EXPERIENCE</div>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionHead number="01" label="THE PROFILE" title={<>ENGINEERING MINDSET.<br/><span>TECHNOLOGY FIRST.</span></>} sub="A multidisciplinary approach to building useful digital and physical systems."/>
        <div className="about-layout"><div className="about-statement"><span className="giant-quote">“</span><p>I enjoy solving problems where <b>code meets the real world</b> — from predictive models and cloud applications to sensor-driven automation and robotics.</p></div>
          <div className="about-details"><p>I'm pursuing Mechanical Engineering at <strong>Sanjivani College of Engineering, Kopargaon</strong>. Alongside my core engineering studies, I've been building skills in Python, data analysis, machine learning, web technologies, AWS and embedded systems.</p><p>This portfolio separates published repositories from prototypes and concepts, so every project has a clear and honest status.</p><div className="about-metrics"><div><b>25</b><span>PROJECT SHOWCASES</span></div><div><b>05</b><span>TECH DOMAINS</span></div><div><b>{repoCount}</b><span>LINKED REPOSITORIES</span></div></div></div>
        </div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <SectionHead number="02" label="SELECTED WORK" title={<>PROJECTS IN<br/><span>FIVE DIMENSIONS.</span></>} sub="Explore machine learning, connected devices, robotics, cloud and defensive security. Filter the work by domain."/>
        <div className="project-toolbar"><div className="filter-tabs">{projectCategories.map(c=><button key={c} className={active===c?'filter-active':''} onClick={()=>setActive(c)}>{c}</button>)}</div><div className="project-count">SHOWING <b>{filtered.length.toString().padStart(2,'0')}</b> / 25</div></div>
        {active==='ALL' ? projectCategories.filter(category=>category!=='ALL').map(category=>{
          const groupProjects=projects.filter(project=>project.category===category);
          return <section className="project-group" key={category}>
            <div className="project-group-heading"><span>{category}</span><b>05 PROJECTS</b><i/></div>
            <div className="projects-grid">{groupProjects.map((p,i)=><ProjectCard key={p.id} project={p} index={i} onOpen={setSelected}/>)}</div>
          </section>;
        }) : <div className="projects-grid">{filtered.map((p,i)=><ProjectCard key={p.id} project={p} index={i} onOpen={setSelected}/>)}</div>}
        <div className="project-disclaimer"><span>PROJECT TRANSPARENCY</span><p>GitHub buttons appear only where a repository has been verified. Prototype, research and concept entries are clearly labelled and are not represented as published code.</p></div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <SectionHead number="03" label="TECH STACK" title={<>TOOLS FOR<br/><span>THE NEXT BUILD.</span></>} sub="A growing toolkit across data, software, cloud and embedded technology."/>
        <div className="skill-matrix">
          {[
            ['01','DATA SCIENCE & ML','Python · SQL · Pandas · NumPy · Matplotlib · Seaborn · Scikit-learn · Regression · Classification · Clustering'],
            ['02','CLOUD & AI','AWS S3 · Model Storage · Cloud Deployment Workflows · Embeddings (exploring) · RAG (exploring) · Generative AI (exploring)'],
            ['03','IoT & EMBEDDED','ESP32 · Arduino · Raspberry Pi · MQTT · DHT11 · Soil Moisture · Ultrasonic · I2C · Relay · Motor Control'],
            ['04','ROBOTICS & DESIGN','Autonomous Systems · Sensor Integration · Obstacle Avoidance · Robotics Concepts · SolidWorks · AutoCAD'],
            ['05','WEB & DEVELOPMENT','HTML · CSS · JavaScript · React · Vite · Git · GitHub · Jupyter Notebook']
          ].map(([n,title,items])=><div className="skill-row" key={n}><span>{n}</span><h3>{title}</h3><p>{items}</p><ArrowUpRight size={17}/></div>)}
        </div>
      </section>

      <section className="cert-section section-wrap" id="certifications">
        <SectionHead number="04" label="LEARNING RECORD" title={<>CERTIFICATIONS &<br/><span>CONTINUOUS LEARNING.</span></>} sub="Courses and learning badges recorded from the credentials shared previously."/>
        <div className="cert-grid">{visibleCerts.map((c,i)=><motion.article className="cert-card" key={c.name} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%3)*.05}}><div className="cert-top"><Award size={19}/><span>{c.type}</span></div><h3>{c.name}</h3><p>{c.issuer}</p><small>{c.date}</small></motion.article>)}</div>
        <button className="show-certificates" onClick={()=>setShowAllCerts(!showAllCerts)}>{showAllCerts?'SHOW LESS':'VIEW ALL CERTIFICATES'} <ArrowDown size={15}/></button>
        <p className="cert-footnote">Credential verification links and IDs were not available in the saved records, so no verification links are fabricated. IBM SkillsBuild items are displayed as badges, not upgraded to formal certifications.</p>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel"><div className="contact-orbit"/><div className="contact-content"><span className="section-kicker">05 / INITIATE CONTACT</span><h2>HAVE A GOOD<br/><span>PROBLEM TO SOLVE?</span></h2><p>Let's collaborate on data, AI, cloud, embedded systems or robotics projects.</p><div className="contact-actions"><a className="button-primary" href="mailto:nimbalkarsarthak18@gmail.com"><Mail size={17}/> LET'S CONNECT</a><a className="button-ghost" href="https://www.linkedin.com/in/sarthak-nimbalkar-129554425" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a><a className="button-ghost" href="https://github.com/nimbalkarsarthak18-dot" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB</a></div></div><div className="contact-index">SN<span>.</span></div></div>
      </section>
    </main>
    <footer className="site-footer"><span>© 2026 SARTHAK NIMBALKAR</span><span>DESIGNED TO EXPLORE WHAT'S NEXT</span><a href="#home">BACK TO TOP ↑</a></footer>
    <AnimatePresence>{selected&&<ProjectDetails project={selected} onClose={()=>setSelected(null)}/>}</AnimatePresence>
  </>;
}
