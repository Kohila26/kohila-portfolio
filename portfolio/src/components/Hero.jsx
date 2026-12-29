import { useState } from 'react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile } from '../data/profile'
export default function Hero() {
  const [photo, setPhoto] = useState(true)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const base = import.meta.env.BASE_URL
  async function download() {
    setBusy(true); setMsg('')
    try {
      const r = await fetch(base + 'resume.pdf')
      if (!r.ok || !r.headers.get('content-type')?.includes('pdf')) throw new Error()
      const url = URL.createObjectURL(await r.blob())
      const a = document.createElement('a'); a.href = url; a.download = 'Kohila_Karnan_Resume.pdf'; a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch { setMsg('The resume is not available right now. Please use the contact section.') }
    setBusy(false)
  }
  return (<section id="home" className="wrap hero">
    <div>
      <h1>{profile.name}</h1>
      <p className="role"><span>MERN Stack Developer | Full Stack Developer</span></p>
      <p className="lead">I build responsive web applications with MongoDB, Express.js, React.js and Node.js, from the database to the screen.</p>
      <div className="actions">
        <a className="btn" href="#projects">View My Projects</a>
        <button className="btn ghost" onClick={download} disabled={busy}>{busy ? 'Downloading…' : 'Download Resume'}</button>
        <a className="icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub/></a>
        <a className="icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin/></a>
      </div>
      <p role="status">{msg}</p>
    </div>
    <div className="photo">{photo ? <img src={base + 'images/profile.jpg'} alt={profile.name} onError={() => setPhoto(false)}/> : <span aria-hidden="true">KK</span>}</div>
  </section>)
}
