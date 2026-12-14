import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import portraitImg from '../assets/portrait.jpg';

const roles = ['DATA SCIENCE', 'MACHINE LEARNING', 'GENERATIVE AI', 'CLOUD & IoT'];

export default function Hero() {
  return (
    <section id="hero" className="hero-advanced tech-grid-bg">
      <div className="hero-ambient hero-ambient-one" />
      <div className="hero-ambient hero-ambient-two" />
      <div className="hero-advanced-inner">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }}>
          <div className="hero-status"><span className="status-pulse" /> AVAILABLE FOR INTERNSHIPS & COLLABORATIONS <span className="hero-status-code">SN / 2026</span></div>
          <p className="hero-overline">HELLO WORLD — I'M</p>
          <h1 className="hero-name">SARTHAK<br /><span>NIMBALKAR</span><i>.</i></h1>
          <div className="hero-role-line"><span className="hero-role-mark">✳</span> ENGINEERING <b>×</b> DATA <b>×</b> INTELLIGENCE</div>
          <p className="hero-description">I build practical technology at the intersection of <strong>data science, machine learning, cloud, and connected systems</strong> — turning datasets and ideas into useful applications.</p>
          <div className="hero-actions">
            <a className="hero-primary" href="#projects">EXPLORE PROJECTS <ArrowUpRight size={17} /></a>
            <a className="hero-secondary" href="https://github.com/nimbalkarsarthak18-dot" target="_blank" rel="noreferrer"><Github size={17} /> GITHUB</a>
            <a className="hero-secondary hero-contact-link" href="#contact"><Mail size={17} /> CONTACT</a>
          </div>
          <div className="hero-specialties"><span>FOCUS AREAS</span>{roles.map((role) => <b key={role}>{role}</b>)}</div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .15 }}>
          <div className="hero-visual-grid" />
          <div className="hero-orbit hero-orbit-a" /><div className="hero-orbit hero-orbit-b" />
          <div className="hero-portrait-frame"><img src={portraitImg} alt="Portrait of Sarthak Nimbalkar" /></div>
          <div className="hero-float-card hero-card-top"><span>01 / PROFILE</span><b>BUILDER MINDSET</b><small>LEARN · BUILD · ITERATE</small></div>
          <div className="hero-float-card hero-card-bottom"><span><i /> CURRENT MODE</span><b>BUILDING WHAT'S NEXT</b><small>PYTHON / ML / CLOUD / IoT</small></div>
          <div className="hero-visual-cross">SN<span>+</span></div>
        </motion.div>
      </div>
      <div className="hero-bottom-bar"><span>SCROLL TO EXPLORE <ArrowDown size={14} /></span><span>BASED IN MAHARASHTRA, INDIA</span><span>PORTFOLIO / 001</span></div>
    </section>
  );
}
