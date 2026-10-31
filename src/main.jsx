import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Mail, MapPin, ArrowUpRight, Menu, X, Award, Code2 } from 'lucide-react';
import './styles.css';
import './news.css';
import './overrides.css';
import './profile.css';
import Legal from './Legal';

const profile = {
  name: 'Shabeeb', surname: 'Kayakkandy', role: 'Full-stack developer & digital solutions builder',
  intro: <>I design and build <a href="#projects">practical digital products</a> for communities, organizations, educational institutions, and businesses — from census platforms and family directories to learning systems and AI assistants.</>,
  bio: <>I’m a full-stack developer based in Abu Dhabi, focused on building useful software that improves how people manage information, communicate, learn, and organize their communities. My work combines clean interfaces, secure backend systems, database design, automation, reporting, and responsive application development.</>,
  email: 'shabeebkk10@gmail.com', phone: '+971543423007', location: 'Abu Dhabi, UAE'
};

const projects = [
  { title: 'Library Management System', desc: 'Digital cataloguing, member management, issue tracking, search, and reports for Kerala Social Centre and Indian Islamic Centre.', tags: ['Product', 'React'], tone: 'coral', href: '#' },
  { title: 'IIC Connect', desc: 'A community platform for announcements, events, member communication, volunteering, and organizational services.', tags: ['Product', 'Mobile'], tone: 'blue', href: '#' },
  { title: 'Vadakara Connect', desc: 'Connecting people, services, organizations, and local initiatives associated with Vadakara.', tags: ['Product', 'Community'], tone: 'green', href: '#' },
  { title: 'Ente Vadakara', desc: 'A single place for local information, people, services, events, and initiatives.', tags: ['Product', 'Community'], tone: 'blue', href: '#' },
  { title: 'GStack IT Solutions', desc: 'Reusable tools, services, workflows, and application components for developers.', tags: ['Open source', 'TypeScript'], tone: 'coral', href: '#' },
  { title: 'Thayyil Family Directory', desc: 'A private, searchable family information platform with profiles, branches, dates, and secure access.', tags: ['Product', 'Database'], tone: 'green', href: '#' },
  { title: 'Uni Compass', desc: 'Educational guidance helping students navigate institutions, courses, and future opportunities.', tags: ['Product', 'Education'], tone: 'blue', href: '#' },
  { title: 'Summit / Camp Management', desc: 'Registration, attendance, accommodation, schedules, teams, announcements, reports, and certificates.', tags: ['Product', 'Events'], tone: 'coral', href: '#' },
  { title: 'Community Census System', desc: 'Structured surveys, member records, dynamic questions, reporting, role-based access, and ID-card generation.', tags: ['Product', 'Data'], tone: 'green', href: '#' },
  { title: 'MyStudyMate LMS', desc: 'Courses, lessons, assignments, quizzes, resources, progress tracking, and educator tools.', tags: ['Product', 'Education'], tone: 'blue', href: '#' },
  { title: 'Jarvis', desc: 'An AI-powered assistant for conversational help, task automation, information retrieval, and smart workflows.', tags: ['Open source', 'AI'], tone: 'coral', href: '#' }
];
const experience = [
  ['Founder', 'UniCompass', 'Present', 'Abu Dhabi, UAE'],
  ['Executive Developer', 'Shb Dev', 'Present', 'Abu Dhabi, UAE'],
  ['Intern', 'Kuttiyadi Legislative Assistants Programme', 'Experience', 'Under MLA Parakkal Abdullah']
];
const skills = ['HTML5', 'CSS3', 'JavaScript', 'Flutter', 'Python', 'Flask', 'MySQL', 'SQLite', 'Firebase'];
const whatsapp = 'https://wa.me/971543423007?text=' + encodeURIComponent('Hello Shabeeb, I would like to discuss a digital project with you.');

function App(){
  if (window.location.pathname === '/privacy-policy') return <Legal page="privacy"/>;
  if (window.location.pathname === '/account-deletion') return <Legal page="deletion"/>;
  const [open, setOpen] = useState(false); const [filter, setFilter] = useState('All');
  const filters = ['All','Product','Open source','Community'];
  const visible = filter === 'All' ? projects : projects.filter(p=>p.tags.includes(filter));
  return <div className="app">
    <header><a className="brand" href="#top" onClick={()=>setOpen(false)}><span className="mark">S</span><span>{profile.name} {profile.surname}</span></a><button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><nav className={open?'show':''}><a href="#about" onClick={()=>setOpen(false)}>About</a><a href="#projects" onClick={()=>setOpen(false)}>Projects</a><a href="#experience" onClick={()=>setOpen(false)}>Experience</a><a className="nav-button" href={`https://wa.me/971543423007?text=${encodeURIComponent('Hello Shabeeb, I would like to discuss a digital project with you.')}`} target="_blank" rel="noreferrer">Let’s talk <ArrowUpRight size={15}/></a></nav></header>
    <main id="top">
      <section className="hero" id="about"><aside><div className="avatar">SK<span></span></div><h3>{profile.name} {profile.surname}</h3><p>{profile.role}</p><div className="side-meta"><span><MapPin size={16}/>{profile.location}</span><a href={`mailto:${profile.email}`}><Mail size={16}/>Email me</a><a href="https://github.com/Shabeeb78623" target="_blank"><Code2 size={16}/>GitHub</a><a href="https://linkedin.com/in/shabeeb78623/" target="_blank"><Code2 size={16}/>LinkedIn</a></div></aside><div className="hero-copy"><p className="eyebrow">HELLO, I’M SHABEEB <span>✦</span></p><h1>Building useful things<br/><em>for curious people.</em></h1><p className="lede">{profile.intro}</p><div className="hero-actions"><a className="primary" href="#projects">See my work <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Get in touch</a></div></div></section>
      <section className="featured"><div className="section-label">01 / NEWS & FEATURES</div><div className="news-grid"><a className="news-card youtube" href="https://youtu.be/gwbCzZ3uxNw?si=wdpsDXP2zBXrlfsS" target="_blank" rel="noreferrer"><div className="news-visual"><span className="play">▶</span><span className="visual-caption">YOUTUBE FEATURE</span></div><div className="news-copy"><span className="pill">Watch the feature</span><h2>Building technology<br/><em>that brings people together.</em></h2><p>A video feature on my work creating practical digital solutions for community organizations.</p><span className="text-link">Watch on YouTube <ArrowUpRight size={16}/></span></div></a><a className="news-card press" href="https://www.sirajlive.com/abu-dhabi-indian-islamic-center-implements-computerized-membership-system-built-by-malayali-student-shabeeb.html" target="_blank" rel="noreferrer"><div className="press-image"><span>SIRAJ<br/><b>LIVE</b></span></div><div className="press-copy"><span className="press-kicker">SIRAJ LIVE · UAE</span><h3>Computerized membership system built by Malayali student Shabeeb implemented at Abu Dhabi Indian Islamic Center</h3><p>Featured news coverage of the community membership platform I built.</p><span className="text-link">Read the article <ArrowUpRight size={16}/></span></div></a></div></section>
      <section className="about-grid"><div className="section-label">02 / A LITTLE ABOUT ME</div><div><p className="big-copy">{profile.bio}</p><div className="skills"><h4>Things I work with</h4><div>{skills.map(s=><span key={s}>{s}</span>)}</div></div></div></section>
      <section id="projects" className="projects"><div className="section-label">03 / SELECTED PROJECTS</div><div className="project-head"><h2>Work I’m proud of.</h2><div className="filters">{filters.map(f=><button className={filter===f?'active':''} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div></div><div className="project-list">{visible.map(p=><a className="project-card" href={p.href} key={p.title}><div className={`project-art ${p.tone}`}><span>{p.title.slice(0,1)}</span></div><div className="project-info"><div><h3>{p.title}</h3><p>{p.desc}</p></div><ArrowUpRight className="arrow"/></div><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></a>)}</div></section>
      <section id="experience" className="experience"><div className="section-label">04 / EXPERIENCE</div><div><h2>Where I’ve been.</h2>{experience.map(([role,company,dates,place])=><div className="job" key={role}><div><h3>{role}</h3><p>{company} · {place}</p></div><span>{dates}</span></div>)}<div className="award"><Award size={21}/><div><b>Winner, Best Product Experience</b><p>Gulf Design Awards · 2024</p></div></div></div></section>
      <section id="contact" className="contact"><div><p className="eyebrow">05 / SAY HELLO</p><h2>Have a good idea?<br/><em>Let’s make it real.</em></h2></div><div><p>I’m always open to interesting problems, kind people, and conversations about the web.</p><a className="primary" href={whatsapp} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={17}/></a></div></section>
    </main><footer><span>© 2026 {profile.name} {profile.surname}</span><span>Designed & built with intention.</span><div><a href="/privacy-policy">Privacy</a><a href="/account-deletion">Delete account</a><a href="https://github.com/Shabeeb78623"><Code2 size={17}/></a><a href="https://linkedin.com/in/shabeeb78623/"><Code2 size={17}/></a></div></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
