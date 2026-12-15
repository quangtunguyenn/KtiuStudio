"use client";
import { useEffect, useRef, useState } from "react";

export function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(options[0]);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const pick = (i: number) => { setValue(options[i]); setActive(i); setOpen(false); };

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, options.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open ? pick(active) : setOpen(true); }
    else if (e.key === "Escape") setOpen(false);
  }

  return (
    <div className="sel" ref={ref}>
      <span className="sel-label">{label}</span>
      <input type="hidden" name={name} value={value} />
      <button type="button" className={`sel-btn ${open ? "open" : ""}`} onClick={() => setOpen((o) => !o)} onKeyDown={onKey} aria-haspopup="listbox" aria-expanded={open}>
        <span>{value}</span><i aria-hidden />
      </button>
      <ul className={`sel-list ${open ? "open" : ""}`} role="listbox">
        {options.map((o, i) => (
          <li key={o} role="option" aria-selected={o === value} className={`${o === value ? "sel-on" : ""} ${i === active ? "sel-hl" : ""}`} onMouseEnter={() => setActive(i)} onClick={() => pick(i)}>
            <em>{String(i + 1).padStart(2, "0")}</em>{o}
          </li>
        ))}
      </ul>
    </div>
  );
}
