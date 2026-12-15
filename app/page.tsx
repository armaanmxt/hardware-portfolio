import { profile, experience } from '../content/portfolio';
import { Projects } from './projects';
import { PageMotion } from './page-motion';

export default function Home() {
  return <>
    <PageMotion/>
    <a className="skip" href="#about">Skip to content</a>
    <div className="site-wrap">
      <header className="masthead"><a className="home-link" href="#about" aria-label="Back to top">AM<span aria-hidden="true">↗</span></a><div className="masthead-links"><a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></header>
      <main>
        <section id="about" className="hero">
          <div className="hero-copy">
            <h1><span>Armaan</span> <em>Mathur</em><span className="name-period">.</span></h1><div className="hero-bottom"><div className="hero-bio">
            <p className="hero-intro">I’m a Nanotechnology Engineering student at the <a className="school-link" href="https://uwaterloo.ca/" target="_blank" rel="noopener noreferrer">University of <span>Waterloo <img src="/logos/waterloo.png" alt=""/></span></a>.</p>
            <p className="hero-interests">Interested in <mark>digital hardware, computer architecture, and verification</mark>. Also curious about computer vision and what it takes to run AI on real hardware.</p>
            </div><p className="hero-availability"><span className="availability-dot" aria-hidden="true"/>Looking for <strong>Fall 2027 co-ops</strong>, and open to Summer 2027 opportunities.</p>
            </div>
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <div className="section-top"><h2>Experience</h2></div>
          <div className="experience-list">{experience.map(job=><article className="experience-row" key={job.id}>
            {job.href ? <a className={`org-logo ${job.id}`} href={job.href} target="_blank" rel="noopener noreferrer" aria-label={job.company}><img src={job.logo} alt={job.company}/></a> : <span className={`org-logo ${job.id}`} role="img" aria-label={job.company}><img src={job.logo} alt=""/></span>}
            <div className="experience-copy"><div className="job-heading"><h3>{job.role}</h3><span className="date">{job.period}</span></div>{job.href ? <a className="company" href={job.href} target="_blank" rel="noopener noreferrer">{job.company}</a> : <span className="company">{job.company}</span>}{(job.id === 'stealth' || job.id === 'ciena') && <p className="job-description">{job.summary}</p>}{job.details.length > 0 && <details className="experience-details"><summary>More about the work <span aria-hidden="true">+</span></summary><ul>{job.details.map(detail=><li key={typeof detail === 'string' ? detail : detail.label}>{typeof detail === 'string' ? detail : <><div className="experience-detail-heading"><strong>{detail.label}</strong>{'href' in detail && <a className="experience-source" href={detail.href} target="_blank" rel="noopener noreferrer" aria-label={`${detail.label} ${'linkLabel' in detail ? detail.linkLabel : 'GitHub'}`}>{'linkLabel' in detail ? detail.linkLabel : 'GitHub'}</a>}</div><span>{detail.text}</span></>}</li>)}</ul></details>}</div>
          </article>)}</div>
        </section>
        <section id="projects" className="section work-section">
          <div className="section-top"><h2>Projects</h2></div>
          <Projects/>
        </section>
        <footer id="contact"><div><p className="eyebrow">Get in touch</p><a className="contact-email" href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">{profile.email}</a></div><div className="footer-links"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a></div></footer>
      </main>
    </div>
  </>;
}
