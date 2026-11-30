import { profile, experience } from '../content/portfolio';
import { Projects } from './projects';
import { ThemeToggle } from './theme-toggle';
const Arrow = () => <span aria-hidden="true">↗</span>;
function BrandLink({ href, logo, children, wide = false }: { href: string; logo: string; children: React.ReactNode; wide?: boolean }) {
  return <a className="brand-link" href={href} target="_blank" rel="noopener noreferrer"><span>{children}</span><img className={wide ? 'inline-logo wide' : 'inline-logo'} src={logo} alt="" /></a>;
}
export default function Home() {
  return <>
    <a className="skip" href="#about">Skip to content</a>
    <div className="shell">
      <aside className="sidebar">
        <h1><a href="#about">Armaan Mathur</a></h1>
        <nav aria-label="Sections"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a></nav>
        <div className="socials"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow/></a><a href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">Email <Arrow/></a><a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume <Arrow/></a></div>
        <ThemeToggle/>
      </aside>
      <main>
        <section id="about" className="intro">
          <p>I’m Armaan, a Nanotechnology Engineering student at the <BrandLink href="https://uwaterloo.ca/" logo="/logos/waterloo.png">University of Waterloo</BrandLink>.</p>
          <p>I’m drawn to <mark className="interest-highlight">digital hardware, computer architecture, and verification</mark> — and how better chips can make AI more useful.</p>
          <p className="intro-secondary">I like connecting the pieces, from RTL and embedded systems to computer vision. Lately, I’m especially interested in how AI models run on real hardware.</p>
          <div className="currently"><span className="currently-label"><i/>Currently</span><span>Ray tracing with UWASIC</span><span>L1 cache controller</span></div>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          {experience.map(job=><article className="experience-row" id={job.id} key={job.id}>
            <a className={`org-logo ${job.id}`} href={job.href} target="_blank" rel="noopener noreferrer" aria-label={job.company}><img src={job.logo} alt={job.company} /></a>
            <div className="experience-copy"><div className="row-top"><h3>{job.role}</h3><span className="date">{job.period}</span></div><a className="company" href={job.href} target="_blank" rel="noopener noreferrer">{job.company} <Arrow/></a><details className="experience-details"><summary>More about the work <span aria-hidden="true">+</span></summary><ul>{job.details.map(detail=><li key={detail}>{detail}</li>)}</ul></details></div>
          </article>)}
        </section>
        <section id="projects">
          <div className="section-heading"><h2>Selected projects</h2><span>Chips, code & things that move.</span></div>
          <Projects/>
        </section>
        <footer><a href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow/></a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow/></a><a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume <Arrow/></a></footer>
      </main>
    </div>
  </>;
}
