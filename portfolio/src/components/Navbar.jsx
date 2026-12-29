import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
const links = ['About','Skills','Projects','Education','Certifications','Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (<header className="nav"><nav className="wrap">
    <a className="brand" href="#home">Kohila Karnan</a>
    <button className="menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX/> : <FiMenu/>}</button>
    <ul className={open ? 'open' : ''}>{links.map(l => <li key={l}><a href={'#'+l.toLowerCase()} onClick={() => setOpen(false)}>{l}</a></li>)}</ul>
  </nav></header>)
}
