import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '../data/projects'
export default function Projects() {
  return (<section id="projects" className="wrap"><h2>Projects</h2><div className="grid">
    {projects.map(p => (<article className="card" key={p.name}>
      <h3>{p.name}</h3><p>{p.text}</p>
      <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
      <details><summary>Features</summary><ul className="list">{p.features.map(f => <li key={f}>{f}</li>)}</ul></details>
      <div className="actions">
        {p.repo ? <a className="btn ghost" href={p.repo} target="_blank" rel="noreferrer"><FiGithub/> GitHub</a>
          : <button className="btn ghost" disabled><FiGithub/> Repository link coming soon</button>}
        {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer"><FiExternalLink/> Live Demo</a>}
      </div>
    </article>))}
  </div></section>)
}
