import { useState } from 'react'
import { profile } from '../data/profile'
export default function Contact() {
  const [note, setNote] = useState('')
  function send(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const body = `${f.message}\n\nFrom: ${f.name} <${f.email}>`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    setNote('Your email app should open with a draft. The message is sent only when you press Send there.')
  }
  return (<section id="contact" className="wrap contact"><div><h2>Contact</h2>
      <p>Email: <a href={'mailto:'+profile.email}>{profile.email}</a></p>
      <p><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
      <p><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
      <p>{profile.location}</p></div>
    <form onSubmit={send}>
      <label>Name<input name="name" required/></label>
      <label>Email<input name="email" type="email" required/></label>
      <label>Subject<input name="subject" required/></label>
      <label>Message<textarea name="message" rows="5" required/></label>
      <button className="btn">Open email draft</button><p role="status">{note}</p>
    </form></section>)
}
