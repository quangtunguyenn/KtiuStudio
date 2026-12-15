"use client";
import { useState } from "react";
import { SITE } from "@/lib/content";

export function MapSection() {
  const [i, setI] = useState(0);
  const b = SITE.branches[i];
  return (
    <section className="map" id="ban-do">
      <div className="map-bar wrap">
        <h2 className="h-xl">Ghé <em>studio</em></h2>
        <div className="map-tabs" role="tablist">
          {SITE.branches.map((br, k) => (
            <button key={br.name} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>{br.name}</button>
          ))}
        </div>
        <p className="map-addr">{b.address}<a href={b.link} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.400-6.500 11-6.500 11Z" /><circle cx="12" cy="10" r="2.400" /></svg>Chỉ đường</a></p>
      </div>
      <div className="map-frame">
        <iframe key={b.name} title={`Bản đồ ${b.name}`} src={b.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
  );
}
