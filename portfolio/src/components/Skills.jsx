import { skills } from '../data/skills'
export default function Skills() {
  return (<section id="skills" className="wrap"><h2>Technical skills</h2>
    {Object.entries(skills).map(([group, list]) => (<div className="row" key={group}><h3>{group}</h3>
      <ul className="tags">{list.map(s => <li key={s}>{s}</li>)}</ul></div>))}
  </section>)
}
