import ThemeToggle from "./ThemeToggle";

const CV = "https://drive.google.com/file/d/1xwVQhlZtg6Ma_gU062yipxF-UDAi0d35/view?usp=sharing";

export default function Header() {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="brand" href="#top">Mahim<span>.</span>Chouhan</a>
        <nav className="nav" aria-label="Sections">
          <a href="#work">Work</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
        </nav>
        <a className="btn cv-link" href={CV} target="_blank" rel="noopener">Resume</a>
        <ThemeToggle />
      </div>
    </header>
  );
}
