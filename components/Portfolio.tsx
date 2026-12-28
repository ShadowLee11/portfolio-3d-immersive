"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Scene3D from "./Scene3D";
import { projects, categories, type Category } from "../data/projects";

const services = [
  { icon: "◈", title: "Full-Stack Web Apps", body: "Next.js + TypeScript end to end — typed APIs, auth-ready flows, dashboards and realtime transports that stay fast under real use." },
  { icon: "✦", title: "AI Features & RAG", body: "Document chat with citations, LLM evaluation harnesses, resume and PR analysis — AI wired into products, not demos." },
  { icon: "⬡", title: "Systems & Backends", body: "In-memory stores, task queues and streaming pipelines built from first principles, with tests and honest benchmarks." },
  { icon: "◎", title: "Tools & Extensions", body: "Chrome extensions, PWAs and trackers that solve one sharp problem — like scoring Korean job postings for foreign developers." },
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
  const featured = projects.filter((p) => p.featured);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-line", { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.15 });
      gsap.fromTo(".hero-portrait", { y: 60, opacity: 0, rotate: 2 }, { y: 0, opacity: 1, rotate: 0, duration: 1.1, ease: "power3.out", delay: 0.35 });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 36, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.to(".hero-inner", {
        y: -70, opacity: 0.25, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="page">
      <a className="skip" href="#work">Skip to work</a>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Tanim — home">TANIM<span>.</span></a>
        <nav aria-label="Sections">
          <a href="#about">About</a><a href="#services">What I Do</a>
          <a href="#work">Work</a><a href="#stack">Techstack</a>
        </nav>
        <a className="nav-cta" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">GitHub ↗</a>
      </header>

      <section className="hero" id="top">
        <Scene3D />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-line">Seoul, South Korea · Full-Stack &amp; AI Engineer</p>
            <h1>
              <span className="hero-line">A D M Tanim</span>
              <span className="hero-line grad">Tasnam</span>
            </h1>
            <p className="hero-sub hero-line">
              I build immersive web products with Next.js &amp; TypeScript — realtime systems,
              AI features with citations, and backends built from first principles.
            </p>
            <div className="hero-actions hero-line">
              <a className="btn primary" href="#work">Explore 18 projects ↓</a>
              <a className="btn ghost" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11</a>
            </div>
            <ul className="hero-tags hero-line" aria-label="Core skills">
              {["Next.js", "TypeScript", "Three.js", "RAG / LLM", "Node.js", "Realtime"].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="hero-portrait">
            <div className="portrait-arch">
              <Image src="/tanim-cutout.png" alt="Portrait of A D M Tanim Tasnam" width={881} height={1006} priority />
            </div>
            <div className="portrait-badge b1">CS · Sejong University</div>
            <div className="portrait-badge b2">18 shipped projects</div>
          </div>
        </div>
        <p className="scroll-hint" aria-hidden="true">Scroll — the scene follows</p>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>NEXT.JS ✦ TYPESCRIPT ✦ THREE.JS ✦ RAG ✦ WEBSOCKETS ✦ NODE.JS ✦ GSAP ✦ PWA ✦&nbsp;</span>
          ))}
        </div>
      </div>

      <section id="about" className="section">
        <p className="eyebrow reveal">About</p>
        <h2 className="reveal">Engineer first.<br /><span className="grad">Builder always.</span></h2>
        <div className="about-grid">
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
        </div>
        <dl className="facts reveal">
          <div><dt>Degree</dt><dd>B.Sc. Computer Science Engineering, Sejong University</dd></div>
          <div><dt>Base</dt><dd>Seoul, South Korea</dd></div>
          <div><dt>Focus</dt><dd>Full-stack product engineering + applied AI</dd></div>
          <div><dt>Proof</dt><dd>18 public repositories on GitHub</dd></div>
        </dl>
      </section>

      <section id="services" className="section">
        <p className="eyebrow reveal">What I Do</p>
        <h2 className="reveal">Four ways I <span className="grad">ship value</span></h2>
        <div className="cards">
          {services.map((s, i) => (
            <article key={s.title} className="card reveal">
              <span className="card-num">0{i + 1}</span>
              <span className="card-icon" aria-hidden="true">{s.icon}</span>
              <h3>{s.title}</h3><p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="section">
        <p className="eyebrow reveal">Work</p>
        <h2 className="reveal">Selected flagships,<br /><span className="grad">then everything.</span></h2>
        <div className="featured">
          {featured.map((p) => (
            <a key={p.name} className="feature reveal" href={p.url} target="_blank" rel="noreferrer" style={{ ["--accent" as string]: p.accent }}>
              <span className="feature-cat">{p.category} · Featured</span>
              <h3>{p.title}</h3><p>{p.desc}</p>
              <span className="feature-link">View repository ↗</span>
            </a>
          ))}
        </div>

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
        <div className="grid">
          {visible.map((p) => (
            <a key={p.name} className="proj" href={p.url} target="_blank" rel="noreferrer" style={{ ["--accent" as string]: p.accent }}>
              <span className="proj-top"><span>{p.category}</span><span aria-hidden="true">↗</span></span>
              <h3>{p.title}</h3><p>{p.desc}</p>
              <ul>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            </a>
          ))}
        </div>
        {visible.length === 0 && <p className="empty">No projects match that search yet.</p>}
      </section>

      <section id="stack" className="section">
        <p className="eyebrow reveal">Techstack</p>
        <h2 className="reveal">Tools I reach for <span className="grad">daily</span></h2>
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
        <h2 className="reveal">Let&apos;s build the<br /><span className="grad">next thing.</span></h2>
        <p className="reveal">The fastest way to reach me — and to verify everything above — is GitHub.</p>
        <a className="btn primary big reveal" href="https://github.com/ShadowLee11" target="_blank" rel="noreferrer">github.com/ShadowLee11 ↗</a>
        <div className="foot-row">
          <span>© 2026 A D M Tanim Tasnam · Seoul, South Korea</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
