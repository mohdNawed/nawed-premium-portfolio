import React from 'react';
import { createRoot } from 'react-dom/client';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaCode, FaDatabase, FaServer, FaRocket, FaExternalLinkAlt, FaGraduationCap } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiVite, SiGithub, SiVercel } from 'react-icons/si';
import './style.css';

const user = {
  name: 'Md Nawed Alam',
  role: 'MERN Stack Developer',
  tagline: 'I build clean, responsive and scalable full-stack web applications with React, Node.js, Express and MongoDB.',
  location: 'New Delhi, India',
  native: 'Katihar, Bihar',
  email: 'nawedmr47@gmail.com',
  github: 'https://github.com/mohdNawed',
  portfolio: 'https://naweddev.com',
  education: 'MCA completed from Galgotias University',
  cgpa: 'CGPA 7.3',
};

const skills = [
  { icon: <SiReact />, title: 'Frontend', items: 'React, Vite, HTML, CSS, JavaScript, Responsive UI' },
  { icon: <FaServer />, title: 'Backend', items: 'Node.js, Express.js, REST APIs, Authentication' },
  { icon: <FaDatabase />, title: 'Database', items: 'MongoDB, Mongoose, CRUD Operations' },
  { icon: <FaRocket />, title: 'Tools & Deploy', items: 'Git, GitHub, Vercel, VS Code, npm' },
];

const projects = [
  {
    title: 'Task Management Application',
    type: 'React Project',
    description: 'A productivity application with login flow, protected dashboard, task create/edit/delete, status filter, responsive interface and clean state management.',
    tech: ['React', 'Context API', 'Protected Routes', 'CSS'],
  },
  {
    title: 'MERN Chat Application',
    type: 'Full Stack Project',
    description: 'Chat application concept with user messages, REST API structure, MongoDB models and reusable frontend components.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'Blog Website',
    type: 'MERN Project',
    description: 'A blog platform for creating and managing posts, showing real CRUD flow, routing and backend API integration.',
    tech: ['React', 'Express', 'MongoDB', 'REST API'],
  },
  {
    title: 'Portfolio Website',
    type: 'Personal Brand',
    description: 'Modern personal portfolio to showcase skills, education, projects, contact details and developer profile professionally.',
    tech: ['React', 'Vite', 'CSS', 'Vercel'],
  },
];

const timeline = [
  { year: '2026', title: 'MCA Completed', desc: 'Completed Master of Computer Applications from Galgotias University.' },
  { year: 'Now', title: 'MERN Stack Developer', desc: 'Building practical projects with React, Node.js, Express and MongoDB.' },
  { year: 'Goal', title: 'Full Stack Developer Role', desc: 'Focused on fresher developer roles and real-world full-stack development.' },
];

function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">Nawed<span>.</span></a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="heroText">
          <p className="eyebrow">Available for Fresher Full Stack Developer Roles</p>
          <h1>Hi, I’m <span>{user.name}</span></h1>
          <h2>{user.role}</h2>
          <p className="heroPara">{user.tagline}</p>
          <div className="heroActions">
            <a className="btn primary" href={`mailto:${user.email}`}>Hire Me</a>
            <a className="btn ghost" href="#projects">View Projects</a>
          </div>
          <div className="socials">
            <a href={user.github} target="_blank"><FaGithub /></a>
            <a href={`mailto:${user.email}`}><FaEnvelope /></a>
            <a href={user.portfolio} target="_blank"><FaExternalLinkAlt /></a>
          </div>
        </div>
        <div className="heroCard">
          <div className="avatar">NA</div>
          <h3>{user.name}</h3>
          <p>{user.role}</p>
          <div className="miniStats">
            <span><b>MCA</b> Completed</span>
            <span><b>4+</b> Projects</span>
            <span><b>MERN</b> Stack</span>
          </div>
        </div>
      </section>

      <section id="about" className="section about grid2">
        <div>
          <p className="eyebrow">About Me</p>
          <h2>Developer focused on practical, clean and user-friendly web apps.</h2>
          <p>I am Md Nawed Alam, a MERN Stack Developer from Katihar, Bihar, currently living in New Delhi. I have completed my MCA from Galgotias University with CGPA 7.3. I enjoy building full-stack applications, solving errors, learning new tools and improving projects step by step.</p>
        </div>
        <div className="infoCard">
          <p><FaMapMarkerAlt /> {user.location}</p>
          <p><FaGraduationCap /> {user.education}</p>
          <p><FaCode /> React, Node.js, Express, MongoDB</p>
          <p><FaEnvelope /> {user.email}</p>
        </div>
      </section>

      <section id="skills" className="section">
        <p className="eyebrow center">Skills</p>
        <h2 className="centerTitle">Technology Stack</h2>
        <div className="skillGrid">
          {skills.map((skill) => (
            <article className="skillCard" key={skill.title}>
              <div className="skillIcon">{skill.icon}</div>
              <h3>{skill.title}</h3>
              <p>{skill.items}</p>
            </article>
          ))}
        </div>
        <div className="techCloud">
          {[<SiReact />, <SiJavascript />, <SiNodedotjs />, <SiExpress />, <SiMongodb />, <SiVite />, <SiGithub />, <SiVercel />].map((icon, i) => <span key={i}>{icon}</span>)}
        </div>
      </section>

      <section id="projects" className="section">
        <p className="eyebrow center">Projects</p>
        <h2 className="centerTitle">Featured Work</h2>
        <div className="projectGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <p>{project.type}</p>
              <h3>{project.title}</h3>
              <span>{project.description}</span>
              <div className="chips">{project.tech.map(t => <small key={t}>{t}</small>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section timeline">
        <p className="eyebrow center">Journey</p>
        <h2 className="centerTitle">My Developer Path</h2>
        <div className="timelineBox">
          {timeline.map(item => (
            <div className="timeItem" key={item.title}>
              <strong>{item.year}</strong>
              <div><h3>{item.title}</h3><p>{item.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let’s build something professional together.</h2>
          <p>Open for fresher MERN Stack Developer opportunities, internships, project work and collaboration.</p>
        </div>
        <a className="btn primary" href={`mailto:${user.email}`}>Send Email</a>
      </section>

      <footer>© {new Date().getFullYear()} Md Nawed Alam. Built with React + Vite.</footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
