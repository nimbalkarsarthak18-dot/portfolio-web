import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity, ArrowUpRight, BrainCircuit, CheckCircle2, Clock3, Cloud,
  Code2, Cpu, Database, Eye, Github, Layers3, Network, Server,
  ShieldCheck, Sparkles, Terminal, Wifi
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import ProjectModal from '../components/ProjectModal';

const fields = [
  { name: 'Machine Learning', theme: 'ml', icon: BrainCircuit, eyebrow: 'MODEL RESEARCH // PREDICTIVE SYSTEMS', title: 'MACHINE LEARNING LAB', description: 'Model training, evaluation, data exploration and predictive systems.', labels: ['MODEL TRAINING','FEATURE ANALYSIS','PERFORMANCE METRICS'], stats: ['PYTHON','SCIKIT-LEARN','MODEL EVALUATION'] },
  { name: 'Data Analytics', theme: 'data', icon: Database, eyebrow: 'DATA INTELLIGENCE // VISUAL ANALYTICS', title: 'DATA ANALYTICS STUDIO', description: 'Exploratory analysis, dashboards, statistical insights and data storytelling.', labels: ['DATA CLEANING','VISUALIZATION','BUSINESS INSIGHTS'], stats: ['PANDAS','NUMPY','MATPLOTLIB'] },
  { name: 'IoT', theme: 'iot', icon: Cpu, eyebrow: 'CONNECTED HARDWARE // EDGE SYSTEMS', title: 'IOT & EMBEDDED WORKBENCH', description: 'Microcontrollers, sensors, MQTT telemetry and automation systems.', labels: ['ESP32 / ARDUINO','SENSOR TELEMETRY','AUTOMATION'], stats: ['MICROCONTROLLERS','SENSORS','MQTT'] },
  { name: 'AWS', theme: 'aws', icon: Cloud, eyebrow: 'CLOUD INFRASTRUCTURE // DEPLOYMENT', title: 'CLOUD OPERATIONS ENVIRONMENT', description: 'Cloud architecture, model storage and application deployment workflows.', labels: ['S3 MODEL STORAGE','CLOUD SERVICES','WEB APP DEPLOYMENT'], stats: ['AMAZON S3','CLOUD','DEPLOYMENT'] },
  { name: 'Cybersecurity', theme: 'security', icon: ShieldCheck, eyebrow: 'DEFENSIVE SECURITY // NETWORK VISIBILITY', title: 'SECURITY OPERATIONS ROOM', description: 'Defensive security experiments, authorized network checks and monitoring.', labels: ['NETWORK MONITORING','TCP CHECKS','CSV REPORTING'], stats: ['PYTHON','NETWORKING','DEFENSIVE SECURITY'] },
  { name: 'Generative AI', theme: 'genai', icon: Sparkles, eyebrow: 'GENERATIVE SYSTEMS // LANGUAGE MODELS', title: 'GENERATIVE AI STUDIO', description: 'Language-model applications, retrieval workflows and AI-assisted tools.', labels: ['LLM APPLICATIONS','RETRIEVAL','AI ASSISTANTS'], stats: ['LLMs','RAG','AI APPLICATIONS'] },
  { name: 'Robotics', theme: 'robotics', icon: Network, eyebrow: 'AUTONOMOUS SYSTEMS // ROBOTICS', title: 'ROBOTICS DEVELOPMENT BAY', description: 'Autonomous movement, rescue systems, sensing and robotic prototypes.', labels: ['AUTONOMOUS SYSTEMS','ROBOT CONTROL','SENSING'], stats: ['ROBOTICS','CONTROL','COMPUTER VISION'] },
  { name: 'Mechanical Design', theme: 'mechanical', icon: Layers3, eyebrow: 'CAD // MECHANICAL ENGINEERING', title: 'MECHANICAL DESIGN WORKSHOP', description: 'CAD models, assemblies, mechanisms and component improvement.', labels: ['3D MODELLING','ASSEMBLIES','DESIGN IMPROVEMENT'], stats: ['SOLIDWORKS','CREO','AUTOCAD'] },
  { name: 'Engineering Projects', theme: 'engineering', icon: Code2, eyebrow: 'ENGINEERING // APPLIED INNOVATION', title: 'ENGINEERING INNOVATION LAB', description: 'Interdisciplinary engineering concepts, reports and applied prototypes.', labels: ['PROTOTYPING','SYSTEM DESIGN','RESEARCH'], stats: ['DESIGN','ANALYSIS','INNOVATION'] }
];

const awsProject = {
  id: 'AWS-01',
  title: 'STUDENT SCORE PREDICTION — AWS DEPLOYMENT',
  category: 'AWS',
  tech: ['AWS S3', 'Python', 'Scikit-learn', 'Web Application'],
  models: ['Trained ML Model', 'S3 Model Storage', 'Web Application Integration'],
  shortDesc: 'Student score prediction application using a trained machine-learning model uploaded to Amazon S3.',
  fullDesc: 'Cloud deployment work for the student score prediction project. The trained model is stored in Amazon S3 and used by a web application to support student score predictions.',
  architecture: 'Web Application → Prediction Logic → Model Artifact in Amazon S3 → Predicted Student Score',
  metrics: [
    { label: 'Cloud Storage', value: 'Amazon S3' },
    { label: 'Model', value: 'Student Score Prediction' },
    { label: 'Application', value: 'Web-based Prediction Interface' }
  ],
  githubUrl: 'https://github.com/nimbalkarsarthak18-dot/student-score-predictions',
  highlight: 'Machine Learning on AWS',
  status: 'DEPLOYED'
};

const securityProject = {
  id: 'CY-01',
  title: 'NETWORK SECURITY MONITORING SYSTEM',
  category: 'Cybersecurity',
  tech: ['Python', 'TCP', 'Socket Programming', 'CSV'],
  models: ['Host Reachability Check', 'Limited TCP Port Checks', 'CSV Report Export'],
  shortDesc: 'A defensive-learning tool for localhost or authorized private lab hosts, with limited TCP checks and CSV reporting.',
  fullDesc: 'A small Python defensive-security project for learning and evidence collection. It accepts localhost or private/loopback IP addresses, checks a limited list of TCP ports, summarizes observed results and exports a CSV report. It does not exploit services or collect credentials.',
  architecture: 'Authorized Local Target → Host / TCP Checks → Status Summary → CSV Evidence Report',
  metrics: [
    { label: 'Scope', value: 'Localhost / Authorized Private Hosts' },
    { label: 'Checks', value: 'Limited TCP Port Checks' },
    { label: 'Output', value: 'CSV Monitoring Report' }
  ],
  githubUrl: 'https://github.com/nimbalkarsarthak18-dot/network-monitoring-program',
  highlight: 'Defensive Network Monitoring',
  status: 'REPOSITORY AVAILABLE'
};

function getProjects(fieldName) {
  const categoryMap = {
    'Machine Learning': ['Machine Learning'],
    'Data Analytics': ['Data Analytics'],
    'IoT': ['IoT & Robotics'],
    'AWS': ['AWS'],
    'Cybersecurity': ['Cybersecurity'],
    'Generative AI': ['Generative AI'],
    'Robotics': ['Robotics'],
    'Mechanical Design': ['Mechanical Design'],
    'Engineering Projects': ['Engineering Projects']
  };
  const selected = categoryMap[fieldName] || [];
  const fromArchive = projectsData.filter((project) => selected.includes(project.category));
  if (fieldName === 'AWS') return [...fromArchive, awsProject];
  if (fieldName === 'Cybersecurity') return [...fromArchive, securityProject];
  return fromArchive;
}

function EnvironmentPanel({ field }) {
  const Icon = field.icon;
  return (
    <motion.div
      key={field.theme}
      className={'field-environment env-' + field.theme}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <div className="environment-topline">
        <span><i /> ENVIRONMENT // {field.name.toUpperCase()}</span>
        <span className="environment-live"><Activity size={13} /> SYSTEM READY</span>
      </div>
      <div className="environment-core">
        <div className="environment-copy">
          <span className="environment-eyebrow">{field.eyebrow}</span>
          <h3>{field.title}</h3>
          <p>{field.description}</p>
          <div className="environment-stats">
            {field.stats.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
        <div className="environment-visual" aria-hidden="true">
          <div className="environment-orbit orbit-one" />
          <div className="environment-orbit orbit-two" />
          <div className="environment-icon"><Icon size={62} strokeWidth={1.25} /></div>
          <div className="environment-widget widget-a">
            {field.theme === 'ml' ? <><Activity size={16} /><span>MODEL ACCURACY</span><b>R² / RMSE</b></> :
             field.theme === 'aws' ? <><Cloud size={16} /><span>OBJECT STORAGE</span><b>S3 // REGION</b></> :
             field.theme === 'iot' ? <><Wifi size={16} /><span>DEVICE LINK</span><b>ESP32 // MQTT</b></> :
             field.theme === 'security' ? <><ShieldCheck size={16} /><span>MONITOR STATUS</span><b>DEFENSIVE</b></> :
             <><Sparkles size={16} /><span>MODEL INTERFACE</span><b>LLM // RAG</b></>}
          </div>
          <div className="environment-widget widget-b">
            <span>{field.labels[0]}</span>
            <span>{field.labels[1]}</span>
            <span>{field.labels[2]}</span>
          </div>
          <div className="environment-scanline" />
        </div>
      </div>
      <div className="environment-bottomline">
        <span>FIELD PROFILE LOADED</span>
        <span>SN // PROJECT INTELLIGENCE</span>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, onDetails }) {
  const isOngoing = /ACTIVE|ONGOING|PROTOTYPE/i.test(project.status || '');
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="field-project-card"
    >
      <div className="field-project-head">
        <span className="project-code">{project.id} //</span>
        <span className={'project-status ' + (isOngoing ? 'status-active' : 'status-done')}>
          {isOngoing ? <Clock3 size={13} /> : <CheckCircle2 size={13} />}
          {project.status}
        </span>
      </div>
      <div className="field-project-body">
        <span className="project-category">{project.category.toUpperCase()} / PROJECT FILE</span>
        <h3>{project.title}</h3>
        <p>{project.shortDesc}</p>
        <div className="project-tech-list">
          {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
        {project.models && (
          <div className="project-model-line">
            <Layers3 size={14} />
            <span>{project.models.join(' • ')}</span>
          </div>
        )}
      </div>
      <div className="field-project-actions">
        <button type="button" onClick={() => onDetails(project)}><Eye size={15} /> DETAILS</button>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={15} /> SOURCE CODE <ArrowUpRight size={13} /></a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeField, setActiveField] = useState('Machine Learning');
  const [selectedProject, setSelectedProject] = useState(null);
  const activeConfig = fields.find((field) => field.name === activeField) || fields[0];
  const visibleProjects = useMemo(() => getProjects(activeField), [activeField]);

  return (
    <section id="projects" className="projects-intelligence">
      <div className="projects-intelligence-inner">
        <div className="projects-kicker">
          <span>PROJECTS &amp; INNOVATION LAB</span>
          <span className="projects-kicker-line" />
          <small>FIELD INDEX // 09 DOMAINS</small>
        </div>

        <div className="projects-heading">
          <div>
            <h2>PROJECT <span>INTELLIGENCE</span></h2>
            <p>Explore my work by technology field. Select a field to view the projects I have built.</p>
          </div>
          <div className="projects-heading-mark"><Network size={48} strokeWidth={1} /><span>ENGINEERING<br />MEETS INTELLIGENCE</span></div>
        </div>

        <div className="field-selector" role="tablist" aria-label="Project technology fields">
          <span className="field-selector-label">SELECT FIELD :</span>
          {fields.map((field) => {
            const Icon = field.icon;
            const selected = activeField === field.name;
            return (
              <button
                key={field.name}
                type="button"
                role="tab"
                aria-selected={selected}
                className={'field-selector-button' + (selected ? ' is-selected' : '')}
                onClick={() => setActiveField(field.name)}
              >
                <Icon size={21} strokeWidth={1.7} />
                <span>{field.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <EnvironmentPanel field={activeConfig} />
        </AnimatePresence>

        <div className="projects-results-heading">
          <div>
            <span>//</span>
            <h3>MY {activeField.toUpperCase()} PROJECTS</h3>
          </div>
          <small>{visibleProjects.length} {visibleProjects.length === 1 ? 'PROJECT' : 'PROJECTS'}</small>
        </div>

        {visibleProjects.length > 0 ? (
          <motion.div layout className="field-project-grid">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onDetails={setSelectedProject} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            className="projects-empty-state"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            key={activeField}
          >
            <Sparkles size={30} />
            <span>FIELD INITIALIZED // NO PROJECT FILES PUBLISHED</span>
            <h3>GENERATIVE AI PROJECTS COMING SOON</h3>
            <p>This space is ready for your own Generative AI work. Projects will appear here when you add them.</p>
          </motion.div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
