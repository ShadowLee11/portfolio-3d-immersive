"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroCharacter, DeskScene, TechSpheres } from "./Character3D";
import { projects, categories, type Category } from "../data/projects";

const services = [
  { title: "Full-Stack Web Apps", body: "Next.js + TypeScript end to end — typed APIs, dashboards, realtime transports and checkout flows that stay fast under real use." },
  { title: "AI Features & RAG", body: "Document chat with inline citations, LLM evaluation harnesses, resume and PR analysis — AI wired into products, not demos." },
  { title: "Systems & Backends", body: "In-memory stores, task queues and streaming pipelines built from first principles, with tests and honest limits." },
  { title: "Tools & Extensions", body: "Chrome extensions, PWAs and trackers that solve one sharp problem — like scoring Korean job postings for foreign developers." },
];

const timeline = [
  { when: "Now · Seoul", title: "Independent builder — 18 public projects", body: "Shipping a public portfolio of full-stack, AI and systems projects on GitHub: a Redis-compatible store from scratch, a local-first RAG chatbot, realtime boards, queues and more. Every repo is runnable and verifiable." },
  { when: "2026", title: "KIIP Level 3 passed", body: "Completed Level 3 of Korea's Social Integration Program (사회통합프로그램 3단계 합격) while building and job-hunting in Seoul." },
  { when: "Sejong University", title: "B.Sc. Computer Science Engineering", body: "Computer Science degree from Sejong University — the foundation for the systems work: protocols, data structures, concurrency and typed software design." },
  { when: "Always", title: "Builder first", body: "I learn by shipping. Small, finished, public projects over big unfinished plans — then iterate in the open." },
];

const stack: [string, string[]][] = [
  ["Frontend", ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"]],
  ["Backend", ["Node.js", "REST APIs", "WebSockets", "TCP / RESP", "Queues", "Streaming"]],
  ["AI", ["RAG", "BM25 + TF-IDF", "LLM Evals", "Gemini", "Prompt Design", "NLP"]],
  ["Workflow", ["Git & GitHub", "Vercel", "CI (GitHub Actions)", "ESLint", "Node Test Runner", "PWA"]],
];

export default function Portfolio() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [query, setQuery] = useState("");
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(
    () =>
      projects.filter(
        (p) =>
          (filter === "All" || p.category === filter) &&
          (p.title + p.desc + p.stack.join(" ")).toLowerCase().includes(query.toLowerCase())
      ),
    [filter, query]
  );

  // Loading overlay: progress counter + name reveal, then slide away.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100); setLoaded(true); return;
    }
    const start = performance.now(), dur = 1400;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setProgress(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setLoaded(true), 260);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-line", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, stagger: 0.11, ease: "power3.out" });
      gsap.fromTo(".hero-stage", { y: 80, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 1.15, ease: "power3.out", delay: 0.25 });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.fromTo(".tl-progress", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 55%", scrub: true },
      });
      gsap.to(".hero-inner", {
        y: -80, opacity: 0.2, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".giant", { yPercent: 26, opacity: 0 }, {
        yPercent: 0, opacity: 1, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ".footer", start: "top 72%" },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [loaded]);

  return (
    <div ref={rootRef} className="page">
      <a className="skip" href="#work">Skip to work</a>

      <div className={`loader${loaded ? " done" : ""}`} aria-hidden={loaded}>
        <p className="loader-hello">Hello, I&apos;m</p>
        <p className="loader-name" aria-label="A D M Tanim Tasnam">
          {"TANIM".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.12 + i * 0.11}s` }}>{ch}</span>
          ))}
        </p>
        <div className="loader-bar"><span style={{ width: `${progress}%` }} /></div>
        <p className="loader-pct" role="status">{progress}%</p>
      </div>
      <noscript><style>{`.loader{display:none}`}</style></noscript>

      <header className="nav">
        <a className="brand" href="#top" aria-label="Tanim — home">TANIM<span>.</span></a>
        <nav aria-label="Sections">
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-hello hero-line">Hello! I&apos;m</p>
            <h1>
              <span className="hero-line">A D M Tanim</span>
              <span className="hero-line grad">Tasnam</span>
            </h1>
            <p className="hero-role hero-line">Full-Stack &amp; AI Engineer</p>
            <p className="hero-sub hero-line">
              Seoul-based builder of immersive web products with Next.js &amp; TypeScript —
              realtime systems, AI features with citations, and backends from first principles.
            </p>
            <div className="hero-actions hero-line">
              <a className="btn primary" href="#work">Explore 18 projects ↓</a>
              <a className="btn ghost" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11</a>
            </div>
          </div>
          <div className="hero-stage">
            <HeroCharacter />
            <div className="stage-badge b1">CS · Sejong University</div>
            <div className="stage-badge b2">18 shipped projects</div>
          </div>
        </div>
        <p className="scroll-hint" aria-hidden="true">Scroll<span /></p>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>NEXT.JS ✦ TYPESCRIPT ✦ THREE.JS ✦ RAG ✦ WEBSOCKETS ✦ NODE.JS ✦ GSAP ✦ PWA ✦&nbsp;</span>
          ))}
        </div>
      </div>

      <section id="about" className="section">
        <p className="eyebrow reveal">About Me</p>
        <h2 className="reveal">Engineer first.<br /><span className="grad">Builder always.</span></h2>
        <div className="about-grid">
          <div className="about-photo reveal">
            <Image src="/tanim-cutout.png" alt="Portrait of A D M Tanim Tasnam" width={881} height={1006} />
          </div>
          <div className="about-copy">
            <p className="reveal">
              I&apos;m Tanim — a Computer Science graduate of Sejong University, based in Seoul.
              My work sits where product engineering meets systems thinking: typed full-stack apps
              on the surface, and queues, protocols and retrieval pipelines underneath.
            </p>
            <p className="reveal">
              Every project below is real, public and runnable on GitHub — from a Redis-compatible
              store written from scratch to a local-first RAG chatbot with inline citations for
              English and Korean documents. No mock dashboards, no invented clients.
            </p>
            <dl className="facts reveal">
              <div><dt>Degree</dt><dd>B.Sc. CSE, Sejong University</dd></div>
              <div><dt>Base</dt><dd>Seoul, South Korea</dd></div>
              <div><dt>Focus</dt><dd>Full-stack + applied AI</dd></div>
              <div><dt>Proof</dt><dd>18 public repositories</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <p className="eyebrow reveal">What I Do</p>
        <h2 className="reveal">Four ways I <span className="grad">ship value</span></h2>
        <div className="do-grid">
          <div className="do-stage reveal">
            <DeskScene />
          </div>
          <div className="do-list">
            {services.map((s, i) => (
              <article key={s.title} className="do-item reveal">
                <span className="do-num">0{i + 1}</span>
                <div><h3>{s.title}</h3><p>{s.body}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="career" className="section">
        <p className="eyebrow reveal">Career &amp; Experience</p>
        <h2 className="reveal">The road <span className="grad">so far</span></h2>
        <ol className="timeline">
          <span className="tl-line" aria-hidden="true"><span className="tl-progress" /></span>
          {timeline.map((t, i) => (
            <li key={t.title} className={`tl-item reveal ${i % 2 ? "right" : "left"}`}>
              <span className="tl-dot" aria-hidden="true" />
              <p className="tl-when">{t.when}</p>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="work" className="section">
        <p className="eyebrow reveal">My Work</p>
        <h2 className="reveal">18 projects,<br /><span className="grad">all public.</span></h2>
        <div className="work-tools reveal">
          <div className="filters" role="group" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={filter === c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
          <label className="search">
            <span className="sr-only">Search projects</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, stacks…" type="search" />
          </label>
        </div>
        <p className="count" role="status">{visible.length} of {projects.length} projects</p>
        <ol className="work-list">
          {visible.map((p, i) => (
            <li key={p.name}>
              <a className="work-row" href={p.url} target="_blank" rel="noreferrer" style={{ ["--accent" as string]: p.accent }}>
                <span className="work-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="work-main">
                  <span className="work-title">{p.title}{p.featured && <em className="flag">Flagship</em>}</span>
                  <span className="work-desc">{p.desc}</span>
                  <span className="work-stack">{p.stack.join(" · ")}</span>
                </span>
                <span className="work-cat">{p.category}</span>
                <span className="work-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ol>
        {visible.length === 0 && <p className="empty">No projects match that search yet.</p>}
      </section>

      <section id="stack" className="section wide">
        <p className="eyebrow reveal">My Techstack</p>
        <h2 className="reveal">Tools I reach for <span className="grad">daily</span></h2>
        <div className="spheres-wrap reveal">
          <TechSpheres />
        </div>
        <div className="stack-grid">
          {stack.map(([group, items]) => (
            <div key={group} className="stack-card reveal">
              <h3>{group}</h3>
              <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="footer">
        <p className="eyebrow reveal">Contact</p>
        <h2 className="giant">LET&apos;S WORK<br /><span className="grad">TOGETHER</span></h2>
        <p className="reveal footer-sub">
          The fastest way to reach me — and to verify everything above — is GitHub.
        </p>
        <a className="btn primary big reveal" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a>
        <div className="foot-row">
          <span>© 2026 A D M Tanim Tasnam · Seoul, South Korea</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
