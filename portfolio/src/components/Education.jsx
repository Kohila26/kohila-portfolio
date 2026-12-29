const items = [
  ['2022','B.E. Computer Science and Engineering','Nadar Saraswathi College of Engineering and Technology','CGPA 7.81/10'],
  ['2018','Higher Secondary Certificate','Government Higher Secondary School, Boothipuram','95%'],
  ['2016','SSLC','Government Higher Secondary School, Boothipuram','88%'],
]
export default function Education() {
  return (<section id="education" className="wrap"><h2>Education</h2><ol className="timeline">
    {items.map(([y, t, s, m]) => <li key={y}><time>{y}</time><h3>{t}</h3><p>{s}<br/>{m}</p></li>)}
  </ol></section>)
}
