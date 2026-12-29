import { profile } from '../data/profile'
export default function Footer() {
  return (<footer className="wrap">
    <span>© {new Date().getFullYear()} {profile.name}</span>
    <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
    <a href="#home">Back to top ↑</a>
  </footer>)
}
