import CopyButton from './CopyButton';
import { SITE } from '../data/site';

export default function Contact() {
  return (
    <>
<section className="contact" id="contact">
    <h2>Let's get your site found.</h2>
    <p className="sub">Open to SEO and digital marketing roles. Send a note or connect on LinkedIn.</p>
    <div className="c-grid">
      <div className="c-item"><div><small>Email</small><a className="v" id="email" href={`mailto:${SITE.email}`}>{SITE.email}</a></div><CopyButton target="email" /></div>
      <div className="c-item"><div><small>Phone</small><a className="v" id="phone" href={SITE.phoneHref}>{SITE.phone}</a></div><CopyButton target="phone" /></div>
      <div className="c-item"><div><small>LinkedIn</small><a className="v" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/mahimchouhan</a></div><a className="c-btn" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">Open</a></div>
      <div className="c-item"><div><small>Resume</small><a className="v" href={SITE.cv} target="_blank" rel="noopener noreferrer">View CV on Google Drive</a></div><a className="c-btn" href={SITE.cv} target="_blank" rel="noopener noreferrer">Open</a></div>
    </div>
  </section>
<footer><span>© 2026 {SITE.name}</span><span>SEO Executive · {SITE.location}</span></footer>
    </>
  );
}
