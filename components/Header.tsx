import ThemeToggle from "./ThemeToggle";
import { SITE } from "../data/site";

export default function Header() {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="brand" href="#top">Mahim<span>.</span>Chouhan</a>
        <nav className="nav" aria-label="Sections">
          <a href="#work">Work</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
        </nav>
        <a className="btn cv-link" href={SITE.cv} target="_blank" rel="noopener noreferrer">Resume</a>
        <ThemeToggle />
      </div>
    </header>
  );
}
