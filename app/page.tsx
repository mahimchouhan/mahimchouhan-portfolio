import Header from "../components/Header";
import Hero from "../components/Hero";
import Totals from "../components/Totals";
import Case from "../components/Case";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import LightboxProvider, { type LbShot } from "../components/Lightbox";
import type { Project } from "../components/types";
import projectsData from "../data/projects.json";

const projects = projectsData as unknown as Project[];

export default function Home() {
  // one flat list of screenshots so the viewer can step through every project
  const all: LbShot[] = [];
  const offsets = projects.map((p) => {
    const start = all.length;
    p.shots.forEach((s) => s.type === "shot" && all.push({ file: s.file, title: s.title, caption: s.caption, w: s.w, h: s.h }));
    return start;
  });

  return (
    <LightboxProvider shots={all}>
      <Header />
      <main id="top">
        <Hero />
        <Totals />
        <section id="work">
          <div className="wrap">
            <div className="sec-head">
              <h2>Case studies</h2>
              <p>Real Search Console, GA4 and Google Business Profile screenshots for each project. Click any screenshot to enlarge it.</p>
            </div>
            {projects.map((p, i) => <Case key={p.id} p={p} offset={offsets[i]} />)}
          </div>
        </section>
        <Skills />
        <Experience />
        <div className="wrap"><Contact /></div>
      </main>
    </LightboxProvider>
  );
}
