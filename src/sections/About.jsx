import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Cloud, Code2, Cpu, Database, Network } from 'lucide-react';

const focus = [
  { icon: Database, title: 'DATA SCIENCE', text: 'Python, SQL, data cleaning, exploratory analysis and visual storytelling.' },
  { icon: BrainCircuit, title: 'MACHINE LEARNING', text: 'Predictive modeling, classification, regression, clustering and evaluation.' },
  { icon: Cloud, title: 'AWS & CLOUD', text: 'Working with cloud storage and deploying machine-learning workflows.' },
  { icon: Network, title: 'GENERATIVE AI', text: 'Exploring embeddings, semantic search, RAG and LLM-powered applications.' },
  { icon: Cpu, title: 'IoT & EMBEDDED', text: 'ESP32, Arduino, MQTT, sensor data and connected automation.' },
  { icon: Code2, title: 'WEB & DASHBOARDS', text: 'Building responsive interfaces that make technical systems easier to use.' }
];

export default function About() {
  return (
    <section id="about" className="about-advanced">
      <div className="about-advanced-inner">
        <div className="section-eyebrow"><span>01 / ABOUT</span><i /> <small>PROFILE / DIRECTION</small></div>
        <div className="about-advanced-heading">
          <h2>CURIOUS BY NATURE.<br /><span>BUILDER BY CHOICE.</span></h2>
          <div>
            <p>I am a Mechanical Engineering student at <strong>Sanjivani College of Engineering</strong>, building a technology-focused path across data, software, cloud and connected systems.</p>
            <p>My goal is to turn concepts into working projects — from preparing datasets and training models to connecting hardware and presenting insights through web dashboards.</p>
          </div>
        </div>
        <div className="about-focus-grid">
          {focus.map(({ icon: Icon, title, text }, index) => (
            <motion.article key={title} className="about-focus-card" whileHover={{ y: -5 }}>
              <span className="about-focus-index">0{index + 1}</span>
              <Icon size={23} strokeWidth={1.5} />
              <h3>{title}</h3><p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
