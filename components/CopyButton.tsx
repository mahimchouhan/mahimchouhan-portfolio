"use client";
import { useEffect, useRef, useState } from "react";

export default function CopyButton({ target }: { target: string }) {
  const [label, setLabel] = useState("Copy");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const flash = (text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setLabel(text);
    timer.current = setTimeout(() => setLabel("Copy"), 1500);
  };

  const onClick = async () => {
    const el = document.getElementById(target);
    if (!el) return;
    try {
      await navigator.clipboard.writeText(el.textContent?.trim() ?? "");
      flash("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      flash("Selected");
    }
  };

  return (
    <button className="c-btn" type="button" onClick={onClick}>
      {label}
    </button>
  );
}
