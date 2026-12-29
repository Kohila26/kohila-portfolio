const items = [
  ['MERN Stack Full Stack Development','Professional training, 2026'],
  ['Java Programming','SoloLearn'],['Python Programming','SoloLearn'],['HTML Fundamentals','SoloLearn'],
]
export default function Certifications() {
  return (<section id="certifications" className="wrap"><h2>Certifications and training</h2>
    {items.map(([t, s]) => <div className="row" key={t}><h3>{t}</h3><p>{s}</p></div>)}
  </section>)
}
