"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const attr = root.getAttribute("data-theme");
    const dark = attr === "dark" || (!attr && matchMedia("(prefers-color-scheme: dark)").matches);
    root.setAttribute("data-theme", dark ? "light" : "dark");
  };
  return (
    <button className="btn icon-btn" type="button" aria-label="Switch colour theme" onClick={toggle}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
