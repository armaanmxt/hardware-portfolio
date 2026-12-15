'use client';

import { useEffect, useRef, useState } from 'react';
import { projects, extensionStats } from '../content/portfolio';


function GitHubIcon() {
  return <svg className="project-github" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>;
}

export function Projects() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = selected === null ? null : projects[selected];

  useEffect(() => {
    if (selected === null) return;
    const panel = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (panel && !panel.open) panel.showModal();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [selected]);

  return <>
    <div className="project-grid">{projects.map((item, index) => <article className="project-card" key={item.title}>
      <h3><button className="project-open" type="button" aria-haspopup="dialog" onClick={() => setSelected(index)}>{item.title}<span className="card-arrow" aria-hidden="true">↗</span></button></h3>
      {item.status && <span className="card-status">{item.status}</span>}
      {item.href && <a className="card-github" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} on GitHub`}><GitHubIcon/></a>}
    </article>)}</div>
    <dialog className="project-dialog" ref={dialog} aria-labelledby="project-dialog-title" onClose={() => setSelected(null)} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
    }}>
      {project && <>
        <button type="button" className="dialog-close" aria-label="Close project details" onClick={() => dialog.current?.close()}>×</button>
        <div className="dialog-title"><h3 id="project-dialog-title">{project.title}</h3>{project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}><GitHubIcon/></a>}</div>
        {project.status && <p className="dialog-status">{project.status}</p>}
        <p className="project-summary">{project.summary}</p>
        {project.visual === 'extensions' && <dl className="extension-stats">{extensionStats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>}
        {'details' in project && <ul className="project-notes">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
        <p className="project-tools">{project.meta}</p>
      </>}
    </dialog>
  </>;
}
