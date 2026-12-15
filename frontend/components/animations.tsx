"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { fmtNum } from "@/lib/format";

export function Animations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.085 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      e.preventDefault();
      lenis.scrollTo(id === "#top" ? 0 : id, { offset: -60, duration: 1.6 });
    };
    document.addEventListener("click", onAnchor);

    const $ = <T extends HTMLElement = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
    const inHero = (el: Element) => !!el.closest(".hero");

    const ctx = gsap.context(() => {
      /* ---------- Preloader + hero intro ---------- */
      const intro = gsap.timeline({ onComplete: () => { lenis.start(); } });
      intro
        .fromTo(".pre-logo", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" })
        .fromTo(".pre-line", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, "<0.2")
        .to(".pre-logo", { autoAlpha: 0, y: -20, duration: 0.5, ease: "power2.in" }, "+=0.2")
        .to(".pre", { yPercent: -100, duration: 1.1, ease: "power4.inOut" })
        .set(".pre", { display: "none" })
        .fromTo(".hero [data-split] .wi", { yPercent: 115, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.2, stagger: 0.07, ease: "power4.out" }, "-=0.55")
        .fromTo(".hero [data-clip]", { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, stagger: 0.12, ease: "power4.inOut" }, "-=0.9")
        .fromTo(".hero [data-clip] .ph-media", { scale: 1.35 }, { scale: 1, duration: 1.8, stagger: 0.12, ease: "power3.out" }, "<")
        .fromTo(".hero [data-reveal]", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, ease: "power3.out" }, "-=1.2")
        .fromTo(".hdr", { yPercent: -100 }, { yPercent: 0, duration: 0.9, ease: "power3.out" }, "-=1");

      /* ---------- Reveal chữ ---------- */
      $("[data-split]").filter((el) => !inHero(el)).forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".wi"), { yPercent: 115, autoAlpha: 0 }, {
          yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.06, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      /* ---------- Reveal khối ---------- */
      $("[data-reveal]").filter((el) => !inHero(el)).forEach((el) => {
        gsap.fromTo(el, { y: 36, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      /* ---------- Ảnh: mở màn (clip-path) + zoom-out ---------- */
      $("[data-clip]").filter((el) => !inHero(el)).forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%" } });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" })
          .fromTo(el.querySelector(".ph-media"), { scale: 1.35 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
      });

      /* ---------- Parallax ảnh ---------- */
      $("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -7 }, {
          yPercent: 7, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      /* ---------- Float: khối trôi lệch tốc độ ---------- */
      $("[data-float]").forEach((el) => {
        const d = Number(el.dataset.float);
        gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* ---------- Bản đồ chi nhánh: ghim rơi xuống khi cuộn tới ---------- */
      const pins = $(".ab-pin");
      if (pins.length) {
        gsap.set(pins, { y: -40, autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: ".ab-map", start: "top 75%", once: true,
          onEnter: () => gsap.to(pins, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.25, ease: "bounce.out" }),
        });
      }

      /* ---------- Số liệu: đếm tăng dần khi cuộn tới ---------- */
      $("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const dec = Number(el.dataset.decimals ?? 0);
        const o = { v: 0 };
        el.textContent = fmtNum(0, dec);
        ScrollTrigger.create({
          trigger: el, start: "top 94%", once: true,
          onEnter: () => gsap.to(o, { v: to, duration: 1.2, delay: 0.3, ease: "power1.out", onUpdate: () => { el.textContent = fmtNum(o.v, dec); } }),
        });
      });

      /* ---------- Thanh tiến độ ---------- */
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      /* ---------- Gallery cuộn ngang (desktop) ---------- */
      const mm = gsap.matchMedia();

      /* ---------- Hero: cánh quạt ảnh -> duỗi thẳng -> ảnh giữa nở toàn màn hình ---------- */
      mm.add("(min-width: 900px)", () => {
        const items = $(".strip-item");
        const mid = items[Math.floor(items.length / 2)];
        const mc = Math.floor(items.length / 2);
        items.forEach((el, i) => {
          const k = i - mc;
          gsap.set(el, { rotation: k * 3.4, y: k * k * 9, zIndex: 10 - Math.abs(k), transformOrigin: "50% 105%" });
        });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".hero", start: "top top", end: () => "+=" + window.innerHeight * 1.8, pin: true, refreshPriority: 2, scrub: 0.8, invalidateOnRefresh: true },
        });
        // ảnh giữa (HERO[2]): mở rộng khung thật (không scale) nên luôn nét
        tl.to(items, { rotation: 0, y: 0, duration: 0.4, ease: "power2.inOut" }, 0)
          .to(".hero-title", { yPercent: -35, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, 0)
          .to(".hero .eyebrow", { autoAlpha: 0, duration: 0.25 }, 0)
          .to(mid, { width: () => window.innerWidth, height: () => window.innerHeight, duration: 1.1, ease: "power2.inOut" }, 0.3)
          .to(items.filter((x) => x !== mid), { autoAlpha: 0, duration: 0.6, ease: "power1.in" }, 0.35)
          .fromTo(".hero-shade", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.1)
          .fromTo(".hero-cap", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }, 1.25)
          .to({}, { duration: 0.35 });
      });
      mm.add("(max-width: 899px)", () => {
        const pimg = document.querySelector<HTMLElement>(".pan-track");
        if (pimg) gsap.fromTo(pimg, { x: 0 }, { x: () => -Math.max(0, pimg.offsetWidth - window.innerWidth), ease: "none", scrollTrigger: { trigger: ".pan", start: "top 85%", end: "bottom 15%", scrub: true, invalidateOnRefresh: true } });
        gsap.to(".strip-track", { xPercent: -14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });
      });
      mm.add("(min-width: 900px)", () => {
        /* Dịch vụ: ảnh ghim bên trái, đổi theo mục đang cuộn qua */
        const imgs = $(".svc-img");
        const items = $(".svc-item");
        const count = document.querySelector<HTMLElement>(".svc-count b");
        let cur = -1;
        const activate = (i: number) => {
          if (i === cur) return;
          cur = i;
          imgs.forEach((im, k) => {
            gsap.to(im, { clipPath: k <= i ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut", overwrite: true });
            if (k === i) gsap.fromTo(im.querySelector("img"), { scale: 1.1 }, { scale: 1, duration: 1.2, ease: "power3.out", overwrite: true });
          });
          items.forEach((it, k) => it.classList.toggle("is-active", k === i));
          if (count) { count.textContent = String(i + 1).padStart(2, "0"); gsap.fromTo(count, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out", overwrite: true }); }
        };
        items.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: "top 58%", end: "bottom 58%", onEnter: () => activate(i), onEnterBack: () => activate(i) }));
        activate(0);

        const track = document.querySelector<HTMLElement>(".hg-track");
        if (!track) return;
        const dist = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -dist(), ease: "none",
          scrollTrigger: {
            trigger: ".hg", pin: true, refreshPriority: 1, scrub: 0.8, start: "top top", end: () => "+=" + dist(), invalidateOnRefresh: true,
            // Cuộn LÊN từ phía dưới: bỏ qua cả chu trình cuộn ngang, nhảy thẳng tới đầu section
            onEnterBack: (self) => { lenis.scrollTo(self.start - 2, { duration: 0.7, lock: true, force: true, easing: (t: number) => 1 - Math.pow(1 - t, 3) }); },
          },
        });
        gsap.to(".hg-bar i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".hg", start: "top top", end: () => "+=" + dist(), scrub: true } });
      });

      /* ---------- Section scale-in cho banner lớn ---------- */
      $("[data-zoom]").forEach((el) => {
        gsap.fromTo(el, { scale: 0.86, borderRadius: 40 }, {
          scale: 1, borderRadius: 0, ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 20%", scrub: true },
        });
      });
    });

    /* ---------- Con trỏ tuỳ chỉnh + nam châm + preview dịch vụ ---------- */
    const cleanups: Array<() => void> = [];
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const mv = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: "power3" });
        };
        const lv = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
        el.addEventListener("mousemove", mv); el.addEventListener("mouseleave", lv);
        cleanups.push(() => { el.removeEventListener("mousemove", mv); el.removeEventListener("mouseleave", lv); });
      });
    }

    /* Ảnh/font tải xong làm trang dài ra → tính lại vị trí kích hoạt, nếu không hiệu ứng cuộn chạy sai chỗ */
    let rt: ReturnType<typeof setTimeout>;
    const refresh = () => { clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), 150); };
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);

    return () => {
      clearTimeout(rt);
      ro.disconnect();
      window.removeEventListener("load", refresh);
      cleanups.forEach((c) => c());
      document.removeEventListener("click", onAnchor);
      ctx.revert();
      gsap.ticker.remove(tick);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
