import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

const nav = [
  { href: "#work", label: "Focus" },
  { href: "#approach", label: "Process" },
  { href: "#services", label: "Services" },
];

const systemStudies = [
  {
    name: "Horror",
    category: "AI / STATE DESIGN",
    title: "Build tension through behavior.",
    description:
      "A clear enemy state flow makes encounters feel deliberate. The pacing comes from what the system knows, when it reacts, and how it recovers.",
    steps: [
      { title: "Observe", detail: "Read the environment" },
      { title: "Investigate", detail: "Track last known state" },
      { title: "Pursue", detail: "Commit to a target" },
      { title: "Recover", detail: "Reset with purpose" },
    ],
  },
  {
    name: "Combat",
    category: "INPUT / VALIDATION",
    title: "Make every action feel fair.",
    description:
      "Responsive combat connects player intent to clear timing windows, trusted hit checks, and feedback that confirms what happened.",
    steps: [
      { title: "Input", detail: "Capture player intent" },
      { title: "Window", detail: "Resolve timing" },
      { title: "Validate", detail: "Confirm the hit" },
      { title: "Respond", detail: "Sync player feedback" },
    ],
  },
  {
    name: "Progression",
    category: "ECONOMY / DATA",
    title: "Make progress dependable.",
    description:
      "A progression loop is easier to extend when rewards, server-side rules, persistence, and the next goal each have a clear place.",
    steps: [
      { title: "Earn", detail: "Complete an action" },
      { title: "Verify", detail: "Apply game rules" },
      { title: "Persist", detail: "Save player progress" },
      { title: "Continue", detail: "Set the next goal" },
    ],
  },
  {
    name: "Player UI",
    category: "INTERACTION / STATE",
    title: "Make the next action clear.",
    description:
      "Useful interfaces connect a player action to a predictable state change, clear feedback, and layouts that work across devices.",
    steps: [
      { title: "Choose", detail: "Make an action clear" },
      { title: "Update", detail: "Change the right state" },
      { title: "Confirm", detail: "Show useful feedback" },
      { title: "Adapt", detail: "Fit every screen" },
    ],
  },
];

const services = [
  {
    title: "Full system builds",
    body: "End-to-end combat, horror, simulator, or UI systems — from architecture through implementation.",
  },
  {
    title: "Architecture & refactor",
    body: "Restructure hard-to-extend systems so new features can land cleanly.",
  },
  {
    title: "Feature implementation",
    body: "Design and integrate a focused system into the foundation you already have.",
  },
  {
    title: "Ongoing collaboration",
    body: "Longer-term work, with systems iterated alongside the rest of the game.",
  },
];

function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ink text-stone">
      <header className="site-header sticky inset-x-0 top-0 z-50 border-b border-line/80 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6">
          <a href="#top" className="brand-lockup" aria-label="Romeo, back to top">
            <span className="brand-name">ROMEO</span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-description">LUAU DEVELOPER</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <a href="#contact" className="button button-small button-light">
              Get in touch <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
          <button
            type="button"
            className="menu-button grid size-11 place-items-center border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {open ? (
          <nav
            id="mobile-navigation"
            className="mobile-navigation border-t border-line bg-ink px-6 py-5 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-2">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
              <a
                href="#contact"
                className="button button-light mt-3 justify-center"
                onClick={() => setOpen(false)}
              >
                Get in touch <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section className="hero-section mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-20 md:min-h-[min(790px,calc(100svh-4.5rem))] md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-10 md:py-24">
          <div className="hero-copy">
            <p className="eyebrow mb-7">
              <span className="eyebrow-line" aria-hidden="true" />
              INDEPENDENT ROBLOX DEVELOPER
            </p>
            <h1 className="hero-title max-w-3xl text-5xl font-medium leading-[0.98] tracking-tight text-balance sm:text-6xl md:text-7xl">
              Roblox systems,
              <br />
              <span>built with intention.</span>
            </h1>
            <p className="hero-lede mt-7 max-w-xl text-base leading-relaxed sm:text-lg">
              Full-stack Luau for horror, combat, simulator, and UI projects. Thoughtful
              architecture, clear scope, and a clean handoff.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contact" className="button button-light">
                Discuss a project <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#work" className="button button-quiet">
                Explore focus areas <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <SystemDiagram />
        </section>

        <section className="about-section border-y border-line bg-panel" aria-label="About">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16 md:py-16">
            <p className="eyebrow">ENGINEERING, NOT JUST SCRIPTS</p>
            <p className="about-statement">
              I treat Roblox like a real engine: clear ownership, predictable data flow, and systems
              that stay maintainable as the game grows.
            </p>
          </div>
        </section>

        <section id="work" className="work-section scroll-mt-24 border-y border-line">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <div className="section-heading mb-12 md:mb-16">
              <div>
                <p className="eyebrow mb-4">SYSTEM EXPLORER</p>
                <h2 className="section-title">See the thinking behind the system.</h2>
              </div>
              <p className="section-intro">
                Pick a focus area to explore a conceptual flow—from a player action to a dependable
                result.
              </p>
            </div>
            <SystemExplorer />
          </div>
        </section>

        <section
          id="approach"
          className="approach-section scroll-mt-24 border-y border-line bg-panel"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <div className="section-heading mb-12 md:mb-16">
              <div>
                <p className="eyebrow mb-4">PROCESS</p>
                <h2 className="section-title">Clear from the start.</h2>
              </div>
              <p className="section-intro">
                Good collaboration starts with a shared definition of the problem and what done
                should look like.
              </p>
            </div>
            <div className="steps-grid">
              <Step
                n="01"
                title="Scope clearly"
                body="Agree on what the system needs to do and how success will be measured."
              />
              <Step
                n="02"
                title="Design the structure"
                body="Set module boundaries, data flow, and ownership before complexity accumulates."
              />
              <Step
                n="03"
                title="Build & refine"
                body="Get the core working, then tune edge cases, feel, and performance."
              />
              <Step
                n="04"
                title="Hand off cleanly"
                body="Leave readable systems with clear extension points — not a black box."
              />
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
          <div className="section-heading mb-12 md:mb-16">
            <div>
              <p className="eyebrow mb-4">SERVICES</p>
              <h2 className="section-title">Ways to work together.</h2>
            </div>
            <p className="section-intro">
              Start with a defined need. We can agree on scope and payment before work begins.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <Card
                key={service.title}
                n={`0${index + 1}`}
                title={service.title}
                body={service.body}
              />
            ))}
          </div>
          <p className="payment-note">
            Payment accepted in <strong>Robux</strong> or <strong>gift cards</strong>.
          </p>
        </section>

        <section id="contact" className="contact-section scroll-mt-24 px-6 pb-24 md:pb-32">
          <div className="contact-panel mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1fr_0.8fr] md:items-end md:gap-16 md:px-12 md:py-16">
            <div>
              <p className="eyebrow mb-4">CONTACT</p>
              <h2 className="section-title max-w-xl">Tell me what you’re building.</h2>
              <p className="contact-copy mt-5 max-w-lg">
                Share the game, the system you need, and any deadline. I’ll let you know if I’m the
                right fit and how I’d approach it.
              </p>
            </div>
            <div>
              <Row platform="Discord" handle="romeothestar" note="Only contact" />
              <p className="contact-note mt-4">
                Include the game, the system, and any deadline in your message.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
          <span className="footer-brand">ROMEO</span>
          <span className="footer-caption">Full-stack Luau systems · Roblox</span>
        </div>
      </footer>
    </div>
  );
}

function SystemExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const study = systemStudies[activeIndex];

  return (
    <div className="study-explorer">
      <nav className="study-index" aria-label="Choose a system concept">
        <p className="study-index-heading">SELECT A FOCUS</p>
        <div className="study-select-list">
          {systemStudies.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className="study-select"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            >
              <span className="study-select-number">0{index + 1}</span>
              <span className="study-select-name">{item.name}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="study-disclaimer">
          Conceptual flows for discussion—not client project screenshots.
        </p>
      </nav>

      <div className="study-detail" aria-live="polite" key={study.name}>
        <div className="study-detail-meta">
          <span>{study.category}</span>
          <span>FLOW / 0{activeIndex + 1}</span>
        </div>
        <h3 className="study-title">{study.title}</h3>
        <p className="study-description">{study.description}</p>
        <div className="study-flow" aria-label={`${study.name} conceptual flow`}>
          {study.steps.map((step, index) => (
            <article className="study-step" key={step.title}>
              <span className="study-step-number">0{index + 1}</span>
              <h4 className="study-step-title">{step.title}</h4>
              <p className="study-step-detail">{step.detail}</p>
            </article>
          ))}
        </div>
        <div className="study-footnote">
          <span className="study-footnote-mark" aria-hidden="true" />
          <span>Clear ownership</span>
          <span className="study-footnote-divider" aria-hidden="true" />
          <span>Predictable data flow</span>
        </div>
      </div>
    </div>
  );
}

function SystemDiagram() {
  return (
    <figure className="system-figure">
      <div className="diagram-heading">
        <p className="eyebrow">SYSTEMS, BY DESIGN</p>
        <span className="diagram-index">FIG. 001</span>
      </div>
      <div className="diagram-frame">
        <svg
          className="system-diagram"
          viewBox="0 0 560 390"
          role="img"
          aria-labelledby="diagram-title diagram-description"
        >
          <title id="diagram-title">A conceptual Roblox system flow</title>
          <desc id="diagram-description">
            Player input moves through server-side validation into shared game state and persistent
            data.
          </desc>
          <defs>
            <pattern id="diagram-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" className="diagram-grid-line" />
            </pattern>
            <marker
              id="diagram-arrow"
              markerWidth="7"
              markerHeight="7"
              refX="5"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,0 L6,3.5 L0,7" className="diagram-arrowhead" />
            </marker>
          </defs>
          <rect width="560" height="390" fill="url(#diagram-grid)" />
          <text x="26" y="34" className="diagram-overline">
            A CONCEPTUAL SYSTEM FLOW
          </text>
          <text x="534" y="34" textAnchor="end" className="diagram-overline">
            CLIENT / SERVER
          </text>

          <path
            d="M188 124 H224 V172"
            className="diagram-connector"
            markerEnd="url(#diagram-arrow)"
          />
          <path
            d="M336 172 V124 H370"
            className="diagram-connector"
            markerEnd="url(#diagram-arrow)"
          />
          <path d="M452 162 V228" className="diagram-connector" markerEnd="url(#diagram-arrow)" />
          <path
            d="M370 270 H336 V238"
            className="diagram-connector diagram-connector-return"
            markerEnd="url(#diagram-arrow)"
          />
          <circle r="3" className="diagram-packet">
            <animateMotion dur="5s" repeatCount="indefinite" path="M188 124 H224 V172" />
          </circle>
          <circle r="3" className="diagram-packet diagram-packet-delay">
            <animateMotion
              dur="5s"
              repeatCount="indefinite"
              begin="1.6s"
              path="M336 172 V124 H370"
            />
          </circle>

          <g className="diagram-node">
            <rect x="26" y="86" width="162" height="76" rx="3" />
            <circle cx="47" cy="111" r="4" className="diagram-node-indicator" />
            <text x="60" y="115" className="diagram-node-label">
              CLIENT
            </text>
            <text x="46" y="143" className="diagram-node-title">
              Player input
            </text>
          </g>

          <g className="diagram-node diagram-node-primary">
            <rect x="224" y="148" width="112" height="90" rx="3" />
            <circle cx="246" cy="174" r="4" className="diagram-node-indicator" />
            <text x="259" y="178" className="diagram-node-label">
              SERVER
            </text>
            <text x="244" y="207" className="diagram-node-title">
              Validate
            </text>
            <text x="244" y="224" className="diagram-node-detail">
              Rules · state
            </text>
          </g>

          <g className="diagram-node">
            <rect x="370" y="86" width="164" height="76" rx="3" />
            <circle cx="391" cy="111" r="4" className="diagram-node-indicator" />
            <text x="404" y="115" className="diagram-node-label">
              GAME STATE
            </text>
            <text x="390" y="143" className="diagram-node-title">
              Shared world
            </text>
          </g>

          <g className="diagram-node">
            <rect x="370" y="228" width="164" height="76" rx="3" />
            <circle cx="391" cy="253" r="4" className="diagram-node-indicator" />
            <text x="404" y="257" className="diagram-node-label">
              PERSISTENCE
            </text>
            <text x="390" y="285" className="diagram-node-title">
              Player data
            </text>
          </g>

          <text x="26" y="354" className="diagram-footer">
            CLEAR BOUNDARIES. PREDICTABLE DATA FLOW.
          </text>
          <text x="534" y="354" textAnchor="end" className="diagram-footer">
            LUAU / ROBLOX
          </text>
        </svg>
      </div>
      <figcaption className="diagram-caption">
        <span>Reliable systems start with clear ownership.</span>
        <span>4+ years in Luau</span>
      </figcaption>
    </figure>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <article className="step">
      <p className="step-number">{n}</p>
      <h3 className="step-title">{title}</h3>
      <p className="step-body">{body}</p>
    </article>
  );
}

function Card({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <article className="service-card">
      <p className="service-number">{n}</p>
      <h3 className="service-title">{title}</h3>
      <p className="service-body">{body}</p>
    </article>
  );
}

function Row({ platform, handle, note }: { platform: string; handle: string; note: string }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(handle);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1600);
    } catch {
      setCopyState("failed");
      window.setTimeout(() => setCopyState("idle"), 2400);
    }
  }

  const buttonLabel =
    copyState === "copied" ? "Copied" : copyState === "failed" ? "Copy unavailable" : "Copy";

  return (
    <div className="contact-row">
      <div className="min-w-0">
        <p className="contact-platform">{platform}</p>
        <p className="contact-handle">{handle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <p className="contact-only hidden sm:block">{note}</p>
        <button
          type="button"
          onClick={copy}
          className="button button-copy"
          aria-label={`${buttonLabel} ${platform} username`}
        >
          {copyState === "copied" ? <Check size={14} /> : <Copy size={14} />}
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
