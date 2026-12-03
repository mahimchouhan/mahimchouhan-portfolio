"use client";
import { useRef, useState } from "react";

type Row = [string, number, number]; // [date, clicks, impressions]
const W = 640, H = 270, L = 44, R = 52, T = 14, B = 30;
const pw = W - L - R, ph = H - T - B;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const nice = (m: number) => {
  const e = Math.pow(10, Math.floor(Math.log10(m / 4)));
  for (const s of [1, 2, 2.5, 5, 10]) if (s * e * 4 >= m) return s * e;
  return 10 * e;
};
const fmt = (n: number) => (n >= 1e6 ? n / 1e6 + "M" : n >= 1e3 ? n / 1e3 + "K" : "" + n);
const lab = (d: string) => { const p = d.split("-"); return `${MONTHS[+p[1] - 1]} ${+p[2]}`; };

export default function LineChart({ data }: { data: Row[] }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<{ i: number; left: number } | null>(null);

  const cs = nice(Math.max(...data.map((d) => d[1])));
  const is = nice(Math.max(...data.map((d) => d[2])));
  const cmax = cs * 4, imax = is * 4;
  const x = (i: number) => L + (pw * i) / (data.length - 1);
  const yc = (v: number) => T + ph * (1 - v / cmax);
  const yi = (v: number) => T + ph * (1 - v / imax);

  const onMove = (ev: React.PointerEvent<SVGSVGElement>) => {
    const r = svgRef.current!.getBoundingClientRect();
    const px = ((ev.clientX - r.left) / r.width) * W;
    const i = Math.max(0, Math.min(data.length - 1, Math.round(((px - L) / pw) * (data.length - 1))));
    const left = (x(i) / W) * r.width;
    setHover({ i, left: left + 160 > r.width ? left - 172 : left + 12 });
  };

  const area = `M${x(0)} ${yc(0)}` + data.map((d, i) => `L${x(i)} ${yc(d[1])}`).join("") + `L${x(data.length - 1)} ${yc(0)}Z`;
  const d = hover ? data[hover.i] : null;

  return (
    <div className="chart-box">
      <svg
        id="chart" ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img"
        aria-label="Line chart of daily Google search clicks and impressions for synzeal.com from August 30 to November 29, 2026."
        onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setHover(null)}
      >
        {[0, 1, 2, 3, 4].map((g) => {
          const yy = T + (ph * g) / 4;
          return (
            <g key={g}>
              <line x1={L} x2={W - R} y1={yy} y2={yy} className="grid" />
              <text x={L - 8} y={yy + 4} textAnchor="end">{fmt(cs * (4 - g))}</text>
              <text x={W - R + 8} y={yy + 4}>{fmt(is * (4 - g))}</text>
            </g>
          );
        })}
        {[0, 14, 28, 42, 56, 70, 84].filter((i) => i < data.length).map((i) => (
          <text key={i} x={x(i)} y={H - 8} textAnchor="middle">{lab(data[i][0])}</text>
        ))}
        <path d={area} fill="var(--blue)" fillOpacity=".10" />
        <path d={"M" + data.map((r, i) => `${x(i)} ${yi(r[2])}`).join("L")} fill="none" stroke="var(--violet)" strokeWidth={1.8} strokeLinejoin="round" />
        <path d={"M" + data.map((r, i) => `${x(i)} ${yc(r[1])}`).join("L")} fill="none" stroke="var(--blue)" strokeWidth={2} strokeLinejoin="round" />
        {hover && d && (
          <>
            <line x1={x(hover.i)} x2={x(hover.i)} y1={T} y2={T + ph} stroke="var(--muted)" strokeWidth={1} strokeDasharray="3 3" />
            <circle cx={x(hover.i)} cy={yc(d[1])} r={4} fill="var(--blue)" />
            <circle cx={x(hover.i)} cy={yi(d[2])} r={4} fill="var(--violet)" />
          </>
        )}
      </svg>
      {hover && d && (
        <div className="tip" style={{ left: Math.max(4, hover.left), top: 8 }}>
          <b>{lab(d[0])}</b>
          <div><span><i style={{ background: "var(--blue)" }} />Clicks</span><span>{d[1].toLocaleString("en-US")}</span></div>
          <div><span><i style={{ background: "var(--violet)" }} />Impr.</span><span>{d[2].toLocaleString("en-US")}</span></div>
        </div>
      )}
    </div>
  );
}
