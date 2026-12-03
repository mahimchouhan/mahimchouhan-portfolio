"use client";
import { useState } from "react";
import Image from "next/image";
import { useLightbox } from "./Lightbox";
import type { Insight, Project } from "./types";

const fmt = (n: number) => (n < 10000 ? n.toLocaleString("en-US") : n >= 100000 && n % 1000 === 0 ? `${n / 1000}K` : n.toLocaleString("en-US"));

function InsightCard({ c }: { c: Insight }) {
  const mx = Math.max(...c.i.map(([, v]) => v));
  return (
    <div className="mini">
      <h4>{c.t}</h4>
      <p className="note">{c.n}</p>
      {c.k === "bars" ? (
        c.i.map(([l, v]) => (
          <div className="bar-row" key={l}>
            <span className="l" title={l}>{l}</span>
            <span className="t"><i style={{ width: `${Math.max((v / mx) * 100, 1.5).toFixed(1)}%` }} /></span>
            <span className="v">{fmt(v)}{c.pct ? "%" : ""}</span>
          </div>
        ))
      ) : (
        <div className="cols">
          {c.i.map(([l, v]) => (
            <div className="col" key={l}>
              <span className="n">{v.toLocaleString("en-US")}</span>
              <span className="bw"><span className="b" style={{ height: `${Math.max((v / mx) * 100, 1.5).toFixed(1)}%` }} /></span>
              <span className="m">{l}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Case({ p, offset }: { p: Project; offset: number }) {
  const [open, setOpen] = useState(false);
  const openLb = useLightbox();
  const cc = p.figs.length > 4 ? "c3" : "c4";
  let n = 0; // running shot index inside this project, for the lightbox

  return (
    <article className="case" id={p.id} aria-labelledby={`${p.id}-h`}>
      <div className="case-top">
        <div className="case-id">
          <p className="tag">{p.tag}{p.freelance && <span className="badge">Freelance</span>}</p>
          <h3 id={`${p.id}-h`}>{p.name}</h3>
          <p className="brief">{p.brief}</p>
          <h4>My role</h4><p>{p.role}</p>
          <h4>Tools</h4><p className="tools">{p.tools}</p>
        </div>
        <div className="case-nums">
          <dl className={`figs ${cc}`}>
            {p.figs.map((f) => (
              <div className="fig" key={f.k}><dd>{f.v}</dd><dt>{f.k}</dt></div>
            ))}
          </dl>
          <p className="figcap">{p.figcap}</p>
          <h4>What I did</h4>
          <ul className="work">{p.work.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </div>

      {p.insights.length > 0 && (
        <div className="insights">{p.insights.map((c) => <InsightCard c={c} key={c.t} />)}</div>
      )}

      {p.keywords && (
        <div className="kwbox">
          <h4>{p.keywords.title}</h4>
          <p className="note">{p.keywords.note}</p>
          {p.keywords.groups.map((g) => (
            <div className="kwg" key={g.name}>
              <b>{g.name} ({g.items.length})</b>
              <ul>{g.items.map((k) => <li key={k}>{k}</li>)}</ul>
            </div>
          ))}
        </div>
      )}

      <div className={`shots${p.loose ? " loose" : ""}${open ? " open" : ""}`}>
        {p.shots.map((s, j) => {
          if (s.type === "group")
            return (
              <div className={`group-title${s.extra ? " extra" : ""}`} key={`g${j}`}>
                <b>{s.title}</b><span>{s.desc}</span>
              </div>
            );
          const index = offset + n++;
          return (
            <figure className={`shot${s.cls.length ? " " + s.cls.join(" ") : ""}${s.extra ? " extra" : ""}`} key={s.file}>
              <button type="button" className="shot-btn" aria-label={`Enlarge: ${s.title}`} onClick={() => openLb(index)}>
                <Image src={`/img/${s.file}.webp`} alt={`${p.name} ${s.title} screenshot`} width={s.w} height={s.h} loading="lazy" style={s.cls.includes("full") ? { aspectRatio: `${s.w} / ${s.h}` } : undefined} />
              </button>
              <figcaption><b>{s.title}</b>{s.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      {p.hiddenCount > 0 && (
        <div className="more-wrap">
          <button type="button" className="btn more-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Show fewer screenshots" : `See more screenshots (${p.hiddenCount})`}
          </button>
        </div>
      )}
    </article>
  );
}
