"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type LbShot = { file: string; title: string; caption: string; w?: number; h?: number };
const Ctx = createContext<(i: number) => void>(() => {});
export const useLightbox = () => useContext(Ctx);

export default function LightboxProvider({ shots, children }: { shots: LbShot[]; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [idx, setIdx] = useState(0);
  const n = shots.length;

  const open = useCallback((i: number) => {
    opener.current = document.activeElement as HTMLElement;
    setIdx(((i % n) + n) % n);
    if (!ref.current?.open) ref.current?.showModal();
  }, [n]);
  const go = (d: number) => setIdx((i) => (((i + d) % n) + n) % n);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onClose = () => opener.current?.focus();
    dlg.addEventListener("close", onClose);
    return () => dlg.removeEventListener("close", onClose);
  }, []);

  const s = shots[idx];
  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        id="lb" ref={ref} aria-label="Screenshot viewer"
        onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
      >
        <div className="lb-in">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="lb-img" src={`/img/${s.file}.webp`} alt={s.title} width={s.w} height={s.h} />
          <p id="lb-cap">{s.title}. {s.caption}</p>
          <div className="lb-bar">
            <button type="button" aria-label="Previous screenshot" onClick={() => go(-1)}>Prev</button>
            <button type="button" onClick={() => ref.current?.close()}>Close</button>
            <button type="button" aria-label="Next screenshot" onClick={() => go(1)}>Next</button>
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
