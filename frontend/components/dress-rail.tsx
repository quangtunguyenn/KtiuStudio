"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type Dress = { name: string; tag: string; image: string };

const STRING = 35; // từ tâm thanh rail tới mép trên ảnh váy
const TOP = 76; // vị trí đỉnh thẻ váy trong khung
const RAIL_EXT = 60; // thanh rail thò ra hai đầu
const MAX_PER = 6; // tối đa số váy treo trên thanh mỗi lần

/** Thanh rail treo toàn bộ váy: rê chuột vào váy nào, váy đó được kéo ra phía trước. */
export function DressRail({ dresses }: { dresses: Dress[] }) {
  const total = dresses.length;
  const [idx, setIdx] = useState(0); // chỉ số váy đang chọn trên toàn danh sách
  const pages = Math.ceil(total / MAX_PER); // chia đều các bộ, không để lẻ vài váy
  const [page, setPage] = useState(0);
  const start = Math.floor((page * total) / pages);
  const vis = dresses.slice(start, Math.floor(((page + 1) * total) / pages));
  const N = vis.length;
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const hooksB = useRef<(HTMLDivElement | null)[]>([]);
  const hooksF = useRef<(HTMLDivElement | null)[]>([]);
  const swipeX = useRef<number | null>(null);
  // vuốt trái/phải trên thanh điều hướng nhỏ để chuyển bộ váy
  const navDown = (e: React.TouchEvent) => { swipeX.current = e.touches[0].clientX; };
  const navUp = (e: React.TouchEvent) => {
    if (swipeX.current === null) return;
    const dx = e.changedTouches[0].clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 28) turn(page + (dx < 0 ? 1 : -1));
  };
  const turn = (p: number) => {
    const np = ((p % pages) + pages) % pages;
    setPage(np);
    setIdx(Math.floor((np * total) / pages));
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Safari/iOS: giữ phần tử trên layer GPU, tránh móc/ảnh bị mất hình khi vuốt
    gsap.defaults({ force3D: true });
    const stage = stageRef.current!;
    const inner = innerRef.current!;
    const st = { active: null as number | null, last: 0, intro: false };
    let mode: "hover" | "scroll" = "hover";

    const geom = () => {
      const W = cards.current[0]?.offsetWidth ?? 320;
      const slope = mode === "hover" ? 0.07 : 0.015;
      const pad = mode === "hover" ? 0 : 22;
      const innerW = mode === "hover" ? stage.clientWidth : pad * 2 + (N - 1) * (W + 16) + W;
      return { W, slope, pad, innerW };
    };

    const xFor = (i: number, a: number | null) => {
      const { W, pad, innerW } = geom();
      if (mode === "scroll") return pad + i * (W + 16);
      const s0 = (innerW - W) / (N - 1);
      if (a === null || a === N - 1) return i * s0;
      const sA = (innerW - 2 * W) / (N - 2);
      return i <= a ? i * sA : (i - 1) * sA + W;
    };

    const snaps = () => Array.from(inner.querySelectorAll<HTMLElement>(".dr-snap"));
    const targets = (i: number) => [items.current[i], hooksB.current[i], hooksF.current[i]].filter(Boolean) as HTMLElement[];

    const layoutStatic = () => {
      const { W, slope, innerW } = geom();
      stage.style.setProperty("--cw", `${W}px`);
      stage.classList.toggle("is-scroll", mode === "scroll");
      snaps().forEach((el, i) => { el.style.left = `${i * (W + 16)}px`; });
      inner.style.width = mode === "scroll" ? `${innerW}px` : "100%";
      stage.style.height = `${cards.current[0]?.offsetHeight ?? 440 + 0}px`;
      stage.style.height = `${(cards.current[0]?.offsetHeight ?? 440) + TOP + slope * innerW + (mode === "scroll" ? 16 : 34)}px`;
      const rail = railRef.current;
      if (rail) {
        rail.style.left = `${-RAIL_EXT}px`;
        rail.style.width = `${innerW + RAIL_EXT * 2}px`;
        rail.style.top = `${TOP - STRING - 3 - slope * (W / 2) - slope * RAIL_EXT}px`;
        rail.style.transform = `rotate(${(Math.atan(slope) * 180) / Math.PI}deg)`;
      }
    };

    const place = (a: number | null, dur: number, opts: { intro?: boolean; kick?: number } = {}) => {
      const { slope } = geom();
      for (let i = 0; i < N; i++) {
        const x = xFor(i, a);
        const y = x * slope;
        const isActive = a === i;
        const z = isActive ? 1000 : i;
        const veil = a === null || isActive ? 0 : 0.16;
        const card = cards.current[i];
        if (card) gsap.to(card, { "--veil": veil, duration: dur, ease: "power3.out", overwrite: "auto" });
        const els = targets(i);
        const el = items.current[i];
        if (el) el.style.zIndex = String(z);
        const props: gsap.TweenVars = { x, y, duration: dur, ease: "power3.out", overwrite: "auto" };
        if (opts.intro) {
          gsap.fromTo(els, { x, y: y - 70, opacity: 0, rotation: (i % 2 ? 1 : -1) * 5 }, {
            x, y, opacity: 1, rotation: 0, duration: 1.4, ease: "elastic.out(1,0.45)", delay: i * 0.045, overwrite: "auto",
          });
          continue;
        }
        gsap.to(els, props);
        if (opts.kick) {
          const k = opts.kick * (isActive ? 0.5 : 0.7 + (i % 3) * 0.25);
          gsap.fromTo(els, { rotation: k }, { rotation: 0, duration: 1.6, ease: "elastic.out(1,0.3)", overwrite: false });
        }
      }
    };

    const setActive = (a: number | null) => {
      if (a === st.active) return;
      const prev = st.active ?? st.last;
      st.active = a;
      if (a !== null) { st.last = a; setIdx(start + a); }
      if (!st.intro) return;
      place(a, 0.75, { kick: a === null ? 0 : a > prev ? -3.2 : a < prev ? 3.2 : 0 });
    };


    const handlers: Array<() => void> = [];
    const bind = () => {
      items.current.forEach((el, i) => {
        if (!el) return;
        const enter = () => { if (mode === "hover") setActive(i); };
        const focus = () => setActive(i);
        el.addEventListener("pointerenter", enter);
        el.addEventListener("focus", focus);
        handlers.push(() => { el.removeEventListener("pointerenter", enter); el.removeEventListener("focus", focus); });
      });
      const leave = () => { if (mode === "hover") setActive(null); };
      stage.addEventListener("pointerleave", leave);
      handlers.push(() => stage.removeEventListener("pointerleave", leave));
    };
    bind();

    const mm = gsap.matchMedia();
    mm.add({ hov: "(min-width: 900px) and (hover: hover)", scr: "not ((min-width: 900px) and (hover: hover))" }, (ctx) => {
      mode = ctx.conditions!.hov ? "hover" : "scroll";
      st.active = null;
      layoutStatic();
      // đặt trước vị trí, ẩn đi chờ hiệu ứng thả váy xuống
      for (let i = 0; i < N; i++) gsap.set(targets(i), { x: xFor(i, null), y: xFor(i, null) * geom().slope, opacity: st.intro ? 1 : 0, rotation: 0 });
      if (st.intro) place(null, 0);
      const onScroll = () => {
        if (mode !== "scroll") return;
        const { W } = geom();
        const k = Math.max(0, Math.min(N - 1, Math.round(stage.scrollLeft / (W + 16))));
        if (k !== st.last) { st.last = k; setIdx(start + k); }
      };
      stage.addEventListener("scroll", onScroll, { passive: true });
      // iOS: thanh địa chỉ co giãn khi vuốt cũng bắn resize (chỉ đổi chiều cao) → bỏ qua, tránh dựng lại giữa chừng
      let lastW = window.innerWidth;
      const onResize = () => {
        if (window.innerWidth === lastW) return;
        lastW = window.innerWidth;
        layoutStatic(); place(mode === "hover" ? st.active : null, 0);
      };
      window.addEventListener("resize", onResize);
      return () => { stage.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); stage.scrollLeft = 0; };
    });

    const trig = ScrollTrigger.create({
      trigger: rootRef.current, start: "top 78%", once: true,
      onEnter: () => {
        st.intro = true; place(null, 0, { intro: true });
      },
    });

    return () => {
      trig.kill();
      mm.revert();
      handlers.forEach((h) => h());
      gsap.killTweensOf([...items.current, ...hooksB.current, ...hooksF.current, ...cards.current]);
    };
  }, [page, N]); // eslint-disable-line react-hooks/exhaustive-deps

  const cur = dresses[idx];

  return (
    <section className="dr" id="vay-cuoi" ref={rootRef}>
      <div className="dr-head wrap">
        <div>
          <p className="eyebrow">Catalogue — váy cưới cao cấp</p>
          <h2 className="h-xl">Chọn chiếc váy <em>dành cho bạn</em></h2>
        </div>
      </div>
      <p className="dr-hint wrap"><span className="dr-hint-d">Rê chuột vào từng mẫu váy để xem</span><span className="dr-hint-m">Vuốt ngang để xem thêm →</span></p>

      <div className="dr-body wrap">
      <div className="dr-stage" ref={stageRef}>
        <div className="dr-inner" ref={innerRef}>
          <div className="dr-rail" ref={railRef} aria-hidden />
          {vis.map((_, i) => <i key={"sn" + i} className="dr-snap" aria-hidden />)}
          {vis.map((d, i) => (
            <div key={"hb" + i} className="hk hk-b" ref={(el) => { hooksB.current[i] = el; }} aria-hidden>
              <svg viewBox="0 0 30 52" width="30" height="52"><path d="M22 16 V25 Q22 27.5 20 27.5" fill="none" stroke="#0b0b0b" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </div>
          ))}
          {vis.map((d, i) => (
            <div key={"hf" + i} className="hk hk-f" ref={(el) => { hooksF.current[i] = el; }} aria-hidden>
              <svg viewBox="0 0 30 52" width="30" height="52">
                <path d="M15 43 V16 C15 13.3 16.4 12.5 18.5 12.5 C20.6 12.5 22 13.3 22 16" fill="none" stroke="#0b0b0b" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M13.9 40 V16 C13.9 13.4 15.2 11.8 18 11.8" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth=".7" strokeLinecap="round" />
              </svg>
            </div>
          ))}
          {vis.map((d, i) => (
            <div key={"d" + i} className="dr-item" ref={(el) => { items.current[i] = el; }} tabIndex={0} role="button" aria-label={d.name}>
              <div className="dr-hanger" aria-hidden><b className="dr-bar-w" /></div>
              <div className="dr-card" ref={(el) => { cards.current[i] = el; }}>
                <img src={d.image} alt={d.name} draggable={false} loading={i < 6 ? "eager" : "lazy"} decoding="async" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="dr-info">
        <div key={"t" + idx} className="dr-txt">
          <h3>{cur.name}</h3>
          <p className="dr-tag">{cur.tag}</p>
        </div>
        <ul className="dr-specs">
          <li><span>Dịch vụ</span>Cho thuê váy cưới cao cấp</li>
          <li><span>Xưởng</span>Xưởng áo cưới riêng Ktiu</li>
          <li><span>Thử váy</span>Theo lịch hẹn tại studio</li>
        </ul>
        <div className="dr-nav" onTouchStart={navDown} onTouchEnd={navUp}>
          <button type="button" className="dr-arrow" onClick={() => turn(page - 1)} aria-label="Bộ váy trước">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="dr-dots">{Array.from({ length: pages }, (_, p) => (<button key={p} type="button" className={p === page ? "on" : ""} onClick={() => turn(p)} aria-label={`Bộ váy ${p + 1}`} />))}</div>
          <button type="button" className="dr-arrow" onClick={() => turn(page + 1)} aria-label="Bộ váy tiếp theo">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <a href="#dat-lich" className="btn btn-solid" data-magnetic="">Hẹn thử váy →</a>
      </div>
      </div>
    </section>
  );
}
