import CopyButton from './CopyButton';
export default function Contact() {
  return (
    <>
<section className="contact" id="contact" style={{paddingBlock:'clamp(28px,5vw,56px)'}}>
    <h2>Let's get your site found.</h2>
    <p className="sub">Open to SEO and digital marketing roles. Send a note or connect on LinkedIn.</p>
    <div className="c-grid">
      <div className="c-item"><div><small>Email</small><span className="v" id="email">mahimchouhan1@gmail.com</span></div><CopyButton target="email" /></div>
      <div className="c-item"><div><small>Phone</small><span className="v" id="phone">+91 73749 23639</span></div><CopyButton target="phone" /></div>
      <div className="c-item"><div><small>LinkedIn</small><a className="v" href="https://www.linkedin.com/in/mahimchouhan/" target="_blank" rel="noopener">linkedin.com/in/mahimchouhan</a></div><a className="c-btn" href="https://www.linkedin.com/in/mahimchouhan/" target="_blank" rel="noopener">Open</a></div>
      <div className="c-item"><div><small>Resume</small><a className="v" href="https://drive.google.com/file/d/1xwVQhlZtg6Ma_gU062yipxF-UDAi0d35/view?usp=sharing" target="_blank" rel="noopener">View CV on Google Drive</a></div><a className="c-btn" href="https://drive.google.com/file/d/1xwVQhlZtg6Ma_gU062yipxF-UDAi0d35/view?usp=sharing" target="_blank" rel="noopener">Open</a></div>
    </div>
  </section>
<footer><span>© 2026 Mahim Chouhan</span><span>SEO Executive · Ahmedabad, Gujarat</span></footer>
    </>
  );
}
