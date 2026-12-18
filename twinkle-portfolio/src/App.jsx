import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Github, Linkedin, Mail,
  MapPin, Sun, Moon, Menu, X, Code2, Terminal, Braces, Database,
  Globe2, Layers3, ExternalLink, GraduationCap, Award, Sparkles,
  Cpu, Coffee, Download, Command, CheckCircle2
} from "lucide-react";

const profile = {
  name: "Twinkle Soni",
  role: "Aspiring Software Engineer",
  location: "Indore, Madhya Pradesh, India",
  email: "sonitwinkle40008@email.com",
  phone: "+91-6232072595",
  github: "https://github.com/twinkleQuest1110",
  linkedin: "https://www.linkedin.com/in/twinkle-s-029991343/",
  leetcode: "https://leetcode.com/u/x0rbit00/"
};

const skills = [
  { title: "Languages", icon: Code2, items: ["C", "C++", "Python", "Java"] },
  { title: "Frontend", icon: Globe2, items: ["HTML5", "CSS3", "JavaScript", "React.js · Beginner"] },
  { title: "Database", icon: Database, items: ["MySQL"] },
  { title: "Core CS", icon: Cpu, items: ["DSA", "OOP", "DBMS", "Operating Systems"] },
  { title: "Tools", icon: Terminal, items: ["GitHub", "VS Code"] }
];

const projects = [
  {
    number: "01",
    title: "Python Mini Games",
    type: "LEARNING PROJECT",
    description: "A small collection of Python games built to strengthen programming fundamentals, logical thinking, and confidence with code.",
    tags: ["Python", "Logic Building", "Beginner Projects"],
    github: "https://github.com/twinkleQuest1110",
    mark: "PY",
    visual: "python"
  },
  {
    number: "02",
    title: "Personal Portfolio",
    type: "WEB DEVELOPMENT",
    description: "A personal space to bring my work, technical interests, learning milestones, and developer identity together.",
    tags: ["HTML5", "CSS3", "Responsive Design"],
    github: "https://github.com/twinkleQuest1110",
    mark: "</>",
    visual: "web"
  }
];

const certifications = [
  ["Programming in Java", "NPTEL", "April 2026", "01"],
  ["Python", "Cisco", "September 2026", "02"],
  ["Networking Basics", "Cisco", "January 2026", "03"],
  ["Modern AI", "Cisco", "October 2026", "04"],
  ["CSS (Basic)", "HackerRank", "October 2026", "05"]
];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("twinkle-theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("twinkle-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Twinkle Soni home">
            <span className="brand-mark">TS<span>.</span></span>
            <span className="brand-name">TWINKLE SONI</span>
          </a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Skills", "Work", "Journey", "Contact"].map(item =>
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            )}
            <a className="mobile-connect" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
          </div>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">
              {theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}
            </button>
            <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X/> : <Menu/>}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
              <span className="status-dot"/> AVAILABLE FOR LEARNING & OPPORTUNITIES
            </motion.div>
            <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.08}}>
              Curious mind.<br/><span className="outline-text">Builder's</span> mindset<span className="accent-dot">.</span>
            </motion.h1>
            <motion.p className="hero-intro" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.18}}>
              I'm <strong>Twinkle Soni</strong>, a Computer Science student passionate about problem-solving, software development, and building practical solutions.
            </motion.p>
            <motion.div className="hero-buttons" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.28}}>
              <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="#about">A little about me <ArrowDownRight size={17}/></a>
            </motion.div>
            <motion.div className="hero-socials" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 size={18}/></a>
              <span className="social-line"/>
              <span className="location"><MapPin size={13}/> INDORE, INDIA</span>
            </motion.div>
          </div>

          <motion.div className="hero-art" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
            <div className="art-orbit orbit-one"/>
            <div className="art-orbit orbit-two"/>
            <div className="photo-card">
              <div className="photo-topline"><span>PROFILE / 001</span><span>2026</span></div>
              <img
  className="profile-photo"
  src="/profile.png"
  alt="Twinkle Soni"
/>
              <div className="photo-caption">
                <div><span className="caption-label">CURRENTLY</span><strong>Learning by building.</strong></div>
                <span className="caption-index">01 — 04</span>
              </div>
            </div>
            <div className="floating-chip chip-code"><Braces size={15}/> C++ / REACT</div>
            <div className="floating-chip chip-spark"><Sparkles size={16}/></div>
            <div className="art-note">DESIGNING<br/>MY NEXT CHAPTER <ArrowDownRight size={16}/></div>
          </motion.div>
          <div className="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span className="scroll-track"><i/></span><span>01 / 05</span></div>
        </section>

        <section className="ticker" aria-label="Areas of interest">
          <div className="ticker-track">
            {["PROBLEM SOLVING", "SOFTWARE DEVELOPMENT", "CONTINUOUS LEARNING", "BUILDING WITH PURPOSE", "PROBLEM SOLVING", "SOFTWARE DEVELOPMENT", "CONTINUOUS LEARNING", "BUILDING WITH PURPOSE"].map((t,i)=>
              <span key={i}>{t}<b>✳</b></span>
            )}
          </div>
        </section>

        <section className="section container about-section" id="about">
          <SectionLabel number="01" title="THE PERSON BEHIND THE CODE"/>
          <div className="about-grid">
            <h2>Not just learning<br/>to code. <em>Learning</em><br/>to think.</h2>
            <div className="about-body">
              <p className="large-copy">I'm a Computer Science student at <strong>Indore Institute of Science and Technology</strong>, currently pursuing my B.Tech (2024–2028).</p>
              <p>I enjoy strengthening my programming fundamentals, practising Data Structures & Algorithms, and exploring frontend development. I believe good engineering comes from curiosity, consistency, and being willing to learn from mistakes.</p>
              <div className="about-meta">
                <div><span>EDUCATION</span><strong>B.Tech · Computer Science</strong></div>
                <div><span>CGPA</span><strong>8.0 / 10</strong></div>
                <div><span>BASED IN</span><strong>Indore, India</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <SectionLabel number="02" title="TOOLS IN MY TOOLKIT"/>
            <div className="section-heading-row">
              <h2>Things I'm<br/><em>getting good at.</em></h2>
              <p>My current stack is a work in progress. I focus on understanding the fundamentals instead of collecting technology logos.</p>
            </div>
            <div className="skills-grid">
              {skills.map((group,i) => {
                const Icon = group.icon;
                return <motion.article className="skill-card" key={group.title} whileHover={{y:-5}} transition={{duration:.2}}>
                  <div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="mono">0{i+1}</span></div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div>
                </motion.article>
              })}
            </div>
          </div>
        </section>

        <section className="section proof-section container" id="journey">
          <SectionLabel number="03" title="PROGRESS, NOT PERFECTION"/>
          <div className="proof-card">
            <div className="proof-main">
              <span className="proof-kicker"><Command size={15}/> THE PRACTICE LOG</span>
              <div className="proof-number">150<span>+</span></div>
              <h2>problems solved.<br/><em>Lessons collected.</em></h2>
              <p>Consistently practising Data Structures & Algorithms on LeetCode to improve logical thinking, coding efficiency, and problem-solving skills.</p>
              <a className="button button-light" href={profile.leetcode} target="_blank" rel="noreferrer">Visit my LeetCode <ArrowUpRight size={16}/></a>
            </div>
            <div className="proof-side">
              <div className="terminal-window">
                <div className="terminal-bar"><span/><span/><span/><small>progress.log</small></div>
                <div className="terminal-content">
                  <p><b>const</b> journey = {"{"}</p>
                  <p className="indent">problemsSolved: <i>150+</i>,</p>
                  <p className="indent">mindset: <i>"keep learning"</i>,</p>
                  <p className="indent">nextGoal: <i>"build & improve"</i></p>
                  <p>{"};"}</p>
                  <div className="terminal-success"><CheckCircle2 size={14}/> process.running = true</div>
                  <div className="terminal-cursor">_</div>
                </div>
              </div>
              <div className="proof-footnote"><span>NO SHORTCUTS.</span><span>JUST REPS.</span></div>
            </div>
          </div>
        </section>

        <section className="section container work-section" id="work">
          <SectionLabel number="04" title="SELECTED WORK"/>
          <div className="section-heading-row">
            <h2>Small steps.<br/><em>Real projects.</em></h2>
            <p>Every project is a chance to turn a concept into something tangible and learn what documentation never quite teaches.</p>
          </div>
          <div className="projects-list">
            {projects.map((project) =>
              <article className={`project-row ${project.visual}`} key={project.number}>
                <div className="project-preview">
                  <div className="preview-window">
                    <div className="preview-bar"><span/><span/><span/><small>{project.visual === "python" ? "mini_games.py" : "portfolio.jsx"}</small></div>
                    <div className="preview-code">
                      {project.visual === "python" ?
                        <><span className="code-muted"># a little logic, a lot of practice</span><br/><b>def</b> play_game():<br/><i>&nbsp;&nbsp;guess = input("Your move: ")</i><br/>&nbsp;&nbsp;<em>return</em> "keep trying!"<br/><br/><span className="code-green">▶ run project</span></> :
                        <><span className="code-muted">// turning ideas into interfaces</span><br/><b>const</b> portfolio = {"{"}<br/><i>&nbsp;&nbsp;curiosity: true,</i><br/>&nbsp;&nbsp;learning: <em>"always"</em><br/>{"}"};<br/><br/><span className="code-green">✓ responsive by design</span></>
                      }
                    </div>
                  </div>
                  <span className="preview-stamp">{project.mark}</span>
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.type}</span><span>{project.number} / 02</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={15}/></a>
                  </div>
                </div>
              </article>
            )}
          </div>
          <p className="project-note"><Sparkles size={15}/> More projects will find their way here as I keep building.</p>
        </section>

        <section className="section journey-section" id="education">
          <div className="container">
            <SectionLabel number="05" title="THE LEARNING PATH"/>
            <div className="journey-grid">
              <div><h2>Built on<br/><em>the basics.</em></h2><p className="journey-intro">A foundation in computer science, strengthened one concept and one project at a time.</p></div>
              <div className="education-card">
                <div className="edu-icon"><GraduationCap size={22}/></div>
                <span className="mono">2024 — 2028</span>
                <h3>Bachelor of Technology</h3>
                <p>Computer Science Engineering</p>
                <strong>Indore Institute of Science and Technology (IIST)</strong>
                <div className="edu-score"><span>ACADEMIC PERFORMANCE</span><b>8.0 <small>/ 10 CGPA</small></b></div>
              </div>
            </div>
            <div className="cert-header"><h3>Certifications & learning</h3><span>05 CREDENTIALS</span></div>
            <div className="cert-grid">
              {certifications.map(([name,issuer,date,num])=>
                <div className="cert-item" key={num}>
                  <span className="cert-num">{num}</span>
                  <div><h4>{name}</h4><p>{issuer} <span>·</span> {date}</p></div>
                  <Award size={17}/>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="contact-section container" id="contact">
          <div className="contact-panel">
            <div className="contact-orbit"/>
            <div className="contact-content">
              <span className="contact-kicker"><span className="status-dot"/> OPEN TO GOOD CONVERSATIONS</span>
              <h2>Have something<br/>in <em>mind?</em></h2>
              <p>I'm always interested in connecting with people, learning new things, and exploring opportunities in technology.</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={20}/></a>
            </div>
            <div className="contact-side">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={15}/></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={15}/></a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer"><Code2 size={18}/> LeetCode <ArrowUpRight size={15}/></a>
              <a href={`tel:${profile.phone.replaceAll(" ","")}`}><Mail size={18}/> {profile.phone}</a>
              <div className="contact-location"><MapPin size={15}/> {profile.location}</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <a className="brand" href="#home"><span className="brand-mark">TS<span>.</span></span><span className="brand-name">TWINKLE SONI</span></a>
        <p>Designed with curiosity. Built with code.</p>
        <span>© {new Date().getFullYear()} TWINKLE SONI</span>
      </footer>
    </div>
  );
}

function SectionLabel({number,title}) {
  return <div className="section-label"><span>{number}</span><i/><strong>{title}</strong></div>;
}

export default App;
