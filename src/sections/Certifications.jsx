import React, { useMemo, useState } from 'react';
import { Award, Search } from 'lucide-react';

const credentials = [
  ['The Ultimate Job Ready Data Science Course','CodeWithHarry','16 June 2026','Programming & Data'],
  ['Getting Started with Data','IBM SkillsBuild','2 July 2026','Programming & Data'],
  ['Data Fundamentals','IBM SkillsBuild / Credly','Date not recorded','Programming & Data'],
  ['Introduction to Machine Learning – AI and ML Fundamentals Course','GUVI Geek Networks','28 October 2026','AI & Machine Learning'],
  ['Deep Learning Fundamentals: Neural Networks & AI Model Development','GUVI Geek Networks','Date not recorded','Deep Learning'],
  ['Practical Machine Learning – Real-World ML Projects Course','GUVI Geek Networks','Date not recorded','AI & Machine Learning'],
  ['LangChain Complete Course – Build AI Applications with LLMs','GUVI Geek Networks','Date not recorded','Generative AI'],
  ['Deep Learning with TensorFlow – Neural Networks and AI Model Development','GUVI Geek Networks','28 October 2026','Deep Learning'],
  ['Natural Language Processing Using Python','GUVI Geek Networks','28 October 2026','AI & Machine Learning'],
  ['Certificate Program in Applied AI (Statistics to NLP)','GUVI Geek Networks','28 October 2026','AI & Machine Learning'],
  ['Microsoft Copilot Complete Course – AI Productivity and Automation','GUVI Geek Networks','28 October 2026','Generative AI'],
  ['Advanced Cyber Security and Ethical Hacking – Security Expert Training','GUVI Geek Networks','31 October 2026','Cybersecurity'],
  ['Murf AI Complete Course – AI Voice Generation and Text-to-Speech','GUVI Geek Networks','28 October 2026','Generative AI'],
  ['Synthesia Video & AI Design Course – Graphical Design','GUVI Geek Networks','28 October 2026','Generative AI'],
  ['How to Build Your Own Startup?','GUVI Geek Networks','31 October 2026','Professional & Business'],
  ['Java','GUVI Geek Networks','28 October 2026','Programming & Data'],
  ['Scikit-learn for ML Training – Part 1','GUVI Geek Networks','Date not recorded','AI & Machine Learning'],
  ['AI Fundamentals Course – Introduction to Artificial Intelligence for Beginners','GUVI Geek Networks','Date not recorded','AI & Machine Learning'],
  ['ChatGPT for Everyone: Complete Generative AI & Prompt Engineering','GUVI Geek Networks','25 October 2026','Generative AI'],
  ['Microsoft Word','GUVI Geek Networks','25 October 2026','Professional & Business'],
  ['MATLAB Essential Training','LinkedIn Learning','10 December 2026','Engineering & Software'],
  ['Introduction to AI Concepts','Microsoft Learn','15 November 2026','AI & Machine Learning'],
  ['Know Where to Leverage AI in Your Classroom','Microsoft Learn','14 November 2026','AI & Machine Learning'],
  ['EF SET English C2 Proficient (Score 71/100)','EF SET','Shown in portfolio recording','International Accreditation']
];

const categories = ['ALL', ...new Set(credentials.map((item) => item[3]))];

export default function Certifications() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('ALL');
  const filtered = useMemo(() => credentials.filter((item) => {
    const matchesCategory = active === 'ALL' || item[3] === active;
    const haystack = item.join(' ').toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }), [active, query]);

  return <section id="certifications" className="certifications-section">
    <div className="certifications-inner">
      <div className="certifications-kicker">LEARNING RECORD <span/> CREDENTIAL ARCHIVE // {credentials.length} ENTRIES</div>
      <h2>VERIFIED <span>ACCREDITATIONS</span></h2>
      <p className="certifications-intro">Courses, learning badges and credentials recorded in the portfolio archive. Items are labelled by issuer and type; verification links are shown only when available.</p>
      <label className="cert-search"><Search size={17}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search certificates, skills, issuers..."/></label>
      <div className="cert-filters">{categories.map((category)=><button key={category} className={active===category?'selected':''} onClick={()=>setActive(category)}>{category}</button>)}</div>
      <div className="cert-grid">{filtered.map((item,index)=><article className="cert-item" key={item[0]}>
        <div className="cert-image-placeholder"><Award size={32}/><span>CREDENTIAL RECORD / {String(index+1).padStart(2,'0')}</span></div>
        <div className="cert-item-body"><span>{item[3]}</span><h3>{item[0]}</h3><p>{item[1]}</p><small>{item[2]}</small></div>
      </article>)}</div>
      {filtered.length===0 && <p className="cert-empty">NO MATCHING CREDENTIALS FOUND.</p>}
    </div>
  </section>;
}
