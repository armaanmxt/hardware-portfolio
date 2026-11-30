'use client';

import { useState } from 'react';
import { projects, extensionStats } from '../content/portfolio';


function GitHubIcon() {
  return <svg className="project-github" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>;
}

export function Projects() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  return <div className="project-explorer">
    <nav className="project-index" aria-label="Choose a project">
      {projects.map((item,index)=><button type="button" key={item.title} aria-pressed={selected === index} aria-controls="project-spotlight" onClick={()=>setSelected(index)}>{item.title}<span aria-hidden="true">{selected === index ? '−' : '+'}</span></button>)}
    </nav>
    <label className="project-picker">Choose a project<select value={selected} onChange={event=>setSelected(Number(event.target.value))}>{projects.map((item,index)=><option key={item.title} value={index}>{item.title}</option>)}</select></label>
    <article className={`project-spotlight work-${project.visual}`} id="project-spotlight" key={project.title} aria-live="polite">
      <div className="spotlight-title"><h3>{project.title}</h3>{project.href && <a className="github-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}><GitHubIcon/></a>}</div>
      {project.status && <span className="project-status">{project.status}</span>}
      <p className="spotlight-summary">{project.summary}</p>
      {project.visual === 'extensions' && <dl className="extension-stats">{extensionStats.map(stat=><div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
      <details className="spotlight-details"><summary>More about the build <span aria-hidden="true">+</span></summary>
        {'details' in project && <ul className="project-notes">{project.details.map(detail=><li key={detail}>{detail}</li>)}</ul>}
        <p className="project-tools">{project.meta}</p>
      </details>
    </article>
  </div>;
}
