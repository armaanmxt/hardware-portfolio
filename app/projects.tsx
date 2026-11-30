'use client';

import { useState } from 'react';
import { projects, extensionStats } from '../content/portfolio';
import { ProjectVisual } from './project-visual';

const filters = ['All', 'Hardware', 'Robotics', 'Software'] as const;

function GitHubIcon() {
  return <svg className="project-github" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>;
}

export function Projects() {
  const [filter, setFilter] = useState<typeof filters[number]>('All');
  const visible = projects.filter(project => filter === 'All' || project.group === filter);
  return <>
    <div className="project-toolbar">
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map(value => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}
      </div>
      <span className="project-count" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</span>
    </div>
    <div className="project-grid">
      {visible.map(project => <article className={`project-card work-card work-${project.visual}`} key={project.title}>
        <div className="card-visual"><ProjectVisual kind={project.visual}/></div>
        <div className="card-copy">
          <div className="card-heading"><h3>{project.title}</h3>{project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}><GitHubIcon/></a>}</div>
          {project.status && <span className="project-status"><i aria-hidden="true"/>{project.status}</span>}
          <details className="project-details">
            <summary>Learn more <span aria-hidden="true">+</span></summary>
            <p>{project.summary}</p>
            {project.visual === 'extensions' && <>
              <dl className="extension-stats">{extensionStats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
              <p className="stats-note">Cumulative across all five extensions. Rounded Chrome Web Store figures, checked November 30, 2026; reports through November 27–28. Installs are installation events, not unique users.</p>
            </>}
            {'details' in project && <ul className="project-notes">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
            <div className="project-tags">{project.meta.split(' · ').map(tag => <span key={tag}>{tag}</span>)}</div>
          </details>
        </div>
      </article>)}
    </div>
  </>;
}
