"use client";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/content";
import { SocialIcon } from "./social-icon";

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`hdr ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
      <nav className="hdr-nav" aria-label="Chính">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
      </nav>
      <a href="#top" className="hdr-logo" aria-label="Ktiu Studio" onClick={() => setOpen(false)}>
        <img src="/logo.png" alt="Ktiu Studio" />
      </a>
      <div className="hdr-right">
        <a href={SITE.facebook} target="_blank" rel="noreferrer" className="hdr-ic" aria-label="Facebook"><SocialIcon name="facebook" size={14} /></a>
        <a href={SITE.tiktok} target="_blank" rel="noreferrer" className="hdr-ic" aria-label="TikTok"><svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg></a>
        <a href="#dat-lich" className="btn" data-magnetic="" onClick={() => setOpen(false)}>Đặt lịch</a>
        <button className="hdr-burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}><span /><span /></button>
      </div>
    </header>
  );
}
