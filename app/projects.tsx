'use client';

import { useState } from 'react';
import { projects, extensionStats } from '../content/portfolio';


function GitHubIcon() {
  return <svg className="project-github" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>;
}

export function Projects() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState<string[]>([]);
  const groups = ['All', ...new Set(projects.map(project => project.group))];
  function toggle(title: string) {
    setExpanded(current => current.includes(title) ? current.filter(item => item !== title) : [...current, title]);
  }
  return <>
    <div className="project-filters" role="group" aria-label="Filter projects">{groups.map(group => <button key={group} type="button" aria-pressed={filter === group} onClick={() => setFilter(group)}>{group}</button>)}</div>
    <div className="project-grid">{projects.filter(project => filter === 'All' || project.group === filter).map(project => {
      const open = expanded.includes(project.title);
      const panelId = `build-${project.visual}`;
      return <article className={`project-card work-${project.visual}`} key={project.title} data-open={open}>
        <div className="project-title"><h3>{project.title}</h3>{project.href && <a className="github-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}><GitHubIcon/></a>}</div>
        {project.status && <span className="project-status"><span aria-hidden="true"/> {project.status}</span>}
        <p className="project-summary">{project.summary}</p>
        {project.visual === 'extensions' && <dl className="extension-stats">{extensionStats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
        <button className="build-toggle" type="button" aria-expanded={open} aria-controls={panelId} onClick={() => toggle(project.title)}>{open ? 'Less about the build' : 'More about the build'}<span aria-hidden="true">{open ? '−' : '↗'}</span></button>
        <div className="build-details" id={panelId} hidden={!open}>
          {'details' in project && <ul className="project-notes">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
          <p className="project-tools">{project.meta}</p>
        </div>
      </article>;
    })}</div>
  </>;
}
