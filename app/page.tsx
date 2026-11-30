import { profile, experience } from '../content/portfolio';
import { Projects } from './projects';
import { ThemeToggle } from './theme-toggle';
import { SignalStudy } from './signal-study';

export default function Home() {
  return <>
    <a className="skip" href="#about">Skip to content</a>
    <div className="site-wrap">
      <header className="site-header">
        <a className="site-mark" href="#about" aria-label="Armaan Mathur home"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 26L16 5L27 26M10 18H22M5 5V26M27 5V26"/></svg><span>AM</span></a>
        <nav aria-label="Sections"><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
        <ThemeToggle/>
      </header>
      <main>
        <section id="about" className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Engineering · Waterloo</p>
            <h1>Armaan <em>Mathur.</em></h1>
            <p className="hero-intro">I’m a Nanotechnology Engineering student at the <a className="school-link" href="https://uwaterloo.ca/" target="_blank" rel="noopener noreferrer">University of <span>Waterloo <img src="/logos/waterloo.png" alt=""/></span></a>.</p>
            <p className="hero-interests">Interested in <mark>digital hardware, computer architecture, and verification</mark>. Also curious about computer vision and what it takes to run AI on real hardware.</p>
            <div className="hero-links"><a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
          </div>
          <SignalStudy/>
        </section>
        <div className="now-strip"><span className="eyebrow">On my desk</span><p>Ray tracing with UWASIC <span aria-hidden="true">/</span> L1 cache on FPGA</p></div>
        <section id="projects" className="section work-section">
          <div className="section-top"><h2>Selected work<span>.</span></h2><p>A few things I’ve built.</p></div>
          <Projects/>
        </section>
        <section id="experience" className="section experience-section">
          <div className="section-top"><h2>Along the way<span>.</span></h2><p>Teams I’ve worked with.</p></div>
          <div className="experience-list">{experience.map(job=><article className="experience-row" key={job.id}>
            <a className={`org-logo ${job.id}`} href={job.href} target="_blank" rel="noopener noreferrer" aria-label={job.company}><img src={job.logo} alt={job.company}/></a>
            <div className="experience-copy"><div className="job-heading"><h3>{job.role}</h3><span className="date">{job.period}</span></div><a className="company" href={job.href} target="_blank" rel="noopener noreferrer">{job.company}</a><details className="experience-details"><summary>More about the work <span aria-hidden="true">+</span></summary><ul>{job.details.map(detail=><li key={detail}>{detail}</li>)}</ul></details></div>
          </article>)}</div>
        </section>
        <footer id="contact"><div><p className="eyebrow">Get in touch</p><a className="contact-email" href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">{profile.email}</a></div><div className="footer-links"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a></div><span className="footer-signature">Armaan Mathur</span></footer>
      </main>
    </div>
  </>;
}
