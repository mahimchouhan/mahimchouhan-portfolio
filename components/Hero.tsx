import chart from '../data/chart.json';
import LineChart from './LineChart';
export default function Hero() {
  return (
    <>
<section className="hero" style={{paddingTop:'56px'}}>
  <div className="wrap hero-grid">
    <div>
      <p className="eyebrow"><span className="dot" aria-hidden="true"></span>SEO Executive and freelancer · Ahmedabad, India</p>
      <h1>SEO that shows up in <em>Google</em> and in AI answers.</h1>
      <p className="lede">I'm <strong>Mahim Chouhan</strong>. I run technical, on-page and off-page SEO, plus AEO, GEO, AIO, SXO and Google Business Profile work. I write the content for the pages I plan. I also handle social media and have hands-on experience with Meta Ads and Google Ads, so a campaign gets looked at from every channel. I also take freelance SEO and Google Business Profile projects.</p>
      <div className="cta">
        <a className="btn primary" href="#work">See case studies</a>
        <a className="btn" href="https://www.linkedin.com/in/mahimchouhan/" target="_blank" rel="noopener">LinkedIn</a>
        <a className="btn" href="https://drive.google.com/file/d/1xwVQhlZtg6Ma_gU062yipxF-UDAi0d35/view?usp=sharing" target="_blank" rel="noopener">Download CV</a>
      </div>
      <ul className="chips" aria-label="Specialities">
        <li>SEO</li><li>AEO</li><li>GEO</li><li>AIO</li><li>SXO</li><li>GMB</li><li>Content writing</li><li>SMM</li><li>Freelance</li><li>Meta Ads</li><li>Google Ads</li><li>UI/UX</li>
      </ul>
    </div>

    <div className="panel" aria-labelledby="chart-title">
      <div className="panel-head"><b id="chart-title">SynZeal · Search performance</b><span>Google Search Console · Aug 30 – Nov 29, 2026</span></div>
      <div className="kpis">
        <div className="kpi"><small>Total clicks</small><strong>153K</strong></div>
        <div className="kpi"><small>Total impressions</small><strong>2.86M</strong></div>
        <div className="kpi"><small>Average CTR</small><strong>5.4%</strong></div>
      </div>
      <LineChart data={chart as [string, number, number][]} />
      <div className="legend"><span><i style={{background:'var(--blue)'}}></i>Clicks (left axis)</span><span><i style={{background:'var(--violet)'}}></i>Impressions (right axis)</span><span>Hover or touch the chart for daily values</span></div>
    </div>
  </div>
</section>
    </>
  );
}
