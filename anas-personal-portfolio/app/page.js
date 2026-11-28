'use client';

import { useState } from "react";
import { Github, Linkedin, Mail, ArrowUpRight, Code2, Menu, X, Sun, Moon, ExternalLink } from "lucide-react";

const projects = [
  { title: "Personal Portfolio Website", type: "WEB DEVELOPMENT", description: "A responsive portfolio to present my profile, skills, projects and achievements in one place.", tech: ["Next.js", "React", "CSS"], link: "https://github.com/" },
  { title: "Student Management System", type: "FULL-STACK CONCEPT", description: "A simple application concept for organizing student information and academic records.", tech: ["JavaScript", "React", "CSS"], link: "https://github.com/" },
  { title: "Task Manager", type: "PRODUCTIVITY", description: "A clean task-tracking interface designed to make everyday planning easier.", tech: ["React", "JavaScript", "CSS"], link: "https://github.com/" }
];

const skills = ["HTML & CSS", "JavaScript", "React", "Next.js", "Java", "Python", "Git & GitHub", "Responsive Design"];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const theme = dark ? "dark" : "light";

  function submitForm(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(`Hi,\n\n${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return <main className={theme}>
    <header className="nav">
      <a className="brand" href="#home"><span className="brand-mark">Y.</span> ANAS MOHAMMAD</a>
      <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? "links open" : "links"}>{["Home","About","Projects","Skills","Experience","Contact"].map(x=><a key={x} href={`#${x.toLowerCase()}`} onClick={()=>setMenu(false)}>{x}</a>)}</nav>
      <button className="theme" onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
    </header>

    <section id="home" className="hero wrap">
      <div className="eyebrow"><span className="pulse"/> AVAILABLE FOR OPPORTUNITIES</div>
      <h1>Hi, I’m <em>Anas Mohammad.</em><br/>I build things for the web.</h1>
      <p className="intro">I’m Anas Mohammad, a second-year Computer Science and Engineering student (3rd semester) at Sahyadri College of Engineering and Management. I’m passionate about programming, web development and building useful digital experiences.</p>
      <div className="actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="btn secondary" href="#contact">Get in touch</a></div>
      <div className="social"><a href="https://github.com/" target="_blank"><Github size={18}/> GitHub</a><a href="https://linkedin.com/" target="_blank"><Linkedin size={18}/> LinkedIn</a><a href="mailto:your.email@example.com"><Mail size={18}/> Email</a></div>
      <div className="hero-note"><Code2 size={17}/> BUILDING • LEARNING • IMPROVING</div>
    </section>

    <section id="about" className="section wrap">
      <div className="section-label">01 / ABOUT ME</div><div className="section-content">
        <h2>A little about <em>me.</em></h2>
        <p className="large">I enjoy turning ideas into practical digital solutions. I’m continuously learning, experimenting with new technologies and improving my problem-solving skills.</p>
        <div className="about-grid"><div><span className="mini-label">CURRENT FOCUS</span><h3>Frontend development</h3><p>Building responsive interfaces and learning modern web technologies.</p></div><div><span className="mini-label">MY APPROACH</span><h3>Curious by nature</h3><p>I value clean code, consistency, teamwork and learning by building.</p></div></div>
      </div>
    </section>

    <section id="projects" className="section wrap">
      <div className="section-label">02 / SELECTED WORK</div><div className="section-content">
        <div className="section-heading"><h2>Things I’ve <em>built.</em></h2><span className="muted">A selection of projects</span></div>
        <div className="project-grid">{projects.map((p,i)=><article className="project" key={p.title}><div className="project-top"><span>0{i+1}</span><a href={p.link} target="_blank" aria-label="Project link"><ArrowUpRight/></a></div><div className="mini-label">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
      </div>
    </section>

    <section id="skills" className="section wrap">
      <div className="section-label">03 / TOOLKIT</div><div className="section-content"><h2>Skills & <em>technologies.</em></h2><p className="muted">Tools and technologies I’m familiar with and continuously developing.</p><div className="skill-grid">{skills.map((s,i)=><div className="skill" key={s}><span>0{i+1}</span>{s}</div>)}</div></div>
    </section>

    <section id="experience" className="section wrap">
      <div className="section-label">04 / JOURNEY</div><div className="section-content"><h2>Experience & <em>education.</em></h2>
        <div className="timeline"><div className="timeline-item"><span className="date">2025 — PRESENT</span><div><h3>B.Tech CSE Student · 2nd Year</h3><p className="muted">Sahyadri College of Engineering and Management</p><p>Currently in my 3rd semester, learning computer science fundamentals, programming, data structures and web development.</p></div></div><div className="timeline-item"><span className="date">ONGOING</span><div><h3>Independent Learning & Projects</h3><p className="muted">Personal development</p><p>Practising programming and building projects to strengthen practical skills.</p></div></div></div>
      </div>
    </section>

    <section id="achievements" className="section wrap">
      <div className="section-label">05 / MILESTONES</div><div className="section-content"><h2>Achievements & <em>certifications.</em></h2><div className="achievement"><span>✳</span><div><h3>Add your achievements here</h3><p className="muted">Certifications, hackathons, awards, workshops or notable milestones.</p></div><span className="muted">2026</span></div></div>
    </section>

    <section id="contact" className="section wrap contact-section">
      <div className="section-label">06 / CONTACT</div><div className="section-content"><h2>Let’s make something <em>great.</em></h2><p className="large">Have an opportunity, an idea, or just want to connect? My inbox is always open.</p>
        <form onSubmit={submitForm}><div className="form-row"><input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Your email" required/></div><input name="subject" placeholder="Subject" required/><textarea name="message" rows="4" placeholder="Your message..." required/><button className="btn primary" type="submit">Send message <ArrowUpRight size={17}/></button>{sent&&<span className="muted">Opening your email app…</span>}</form>
        <div className="contact-links"><a href="mailto:your.email@example.com"><Mail/> your.email@example.com</a><a href="https://github.com/" target="_blank"><Github/> GitHub</a><a href="https://linkedin.com/" target="_blank"><Linkedin/> LinkedIn</a></div>
      </div>
    </section>
    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">Y.</span> ANAS MOHAMMAD</a><span>Designed & built with Next.js · © 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
  </main>;
}
