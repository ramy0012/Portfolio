import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Menu, X } from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

const nav = [
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#services", label: "Services" },
];

function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ink text-stone">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="text-sm font-bold tracking-[0.28em]">
            ROMEO
          </a>
          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ash transition-colors hover:text-stone"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="press press-fill inline-flex h-10 items-center bg-stone px-4 text-sm font-bold text-ink"
            >
              Contact
            </a>
          </nav>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {open ? (
          <div className="border-t border-line bg-ink px-6 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-base text-ash"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="press press-fill inline-flex h-11 items-center justify-center bg-stone text-sm font-bold text-ink"
                onClick={() => setOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="relative flex min-h-screen items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-20">
          <img
            src="/penthouse.jpg"
            alt=""
            className="hero-shot pointer-events-none absolute inset-0 h-full w-full object-cover object-[68%_center]"
          />
          <div className="hero-veil pointer-events-none absolute inset-0" />
          <div className="relative mx-auto w-full max-w-6xl px-6">
            <p className="mb-5 text-xs font-bold tracking-[0.28em] text-mist">
              FULL-STACK LUAU · 4 YEARS
            </p>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[0.98] tracking-tight text-stone md:text-7xl">
              I build systems
              <br />
              that don’t break.
            </h1>
            <p className="mt-7 max-w-md text-lg font-medium leading-relaxed text-ash">
              Horror. Combat. Simulators. UI.
              <br />
              Clean architecture. Production code. No mess left behind.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="press press-fill inline-flex h-12 items-center justify-center bg-stone px-6 text-sm font-bold text-ink"
              >
                Start a project
              </a>
              <a
                href="#work"
                className="press inline-flex h-12 items-center justify-center border border-line bg-ink/40 px-6 text-sm font-semibold text-stone backdrop-blur-sm hover:bg-ink/70"
              >
                View work
              </a>
            </div>
            <div className="mt-14">
              <Cred label="Discord" value="romeothestar" />
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-panel">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
            <Stat strong="4+" label="Years pure Luau" />
            <Stat strong="Full-stack" label="Client + server" />
            <Stat strong="Self-taught" label="No crutches" />
            <Stat strong="Hire" label="Robux · Gift cards" />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="mb-4 text-xs font-bold tracking-[0.22em] text-mist">ABOUT</p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              I treat Roblox
              <br />
              like a real engine.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-ash md:col-span-7 md:pt-8">
            <p>
              Most Roblox codebases start clean and slowly rot. I write systems with clear ownership,
              predictable data flow, and boundaries that stay maintainable.
            </p>
            <p>
              Four years of pure Luau, written by hand. That still shows in how I structure modules,
              handle state, and keep performance honest.
            </p>
            <p>
              Tools speed me up. They do not replace understanding the problem.
            </p>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-6xl px-6 pb-24">
          <p className="mb-4 text-xs font-bold tracking-[0.22em] text-mist">WORK</p>
          <h2 className="mb-10 text-4xl font-bold tracking-tight md:text-5xl">Systems I ship.</h2>
          <div className="divide-y divide-line border-y border-line">
            <Work
              tag="Horror"
              title="Atmosphere & AI systems"
              body="Stalker behavior, tension loops, dynamic lighting, and player state machines. Dread through systems, not cheap jumpscares."
              points={["Behavior-driven enemy AI", "Client prediction + server validation", "Performance-conscious architecture"]}
            />
            <Work
              tag="Combat"
              title="Fight frameworks"
              body="From responsive melee to ability-driven combat. Feel, timing, and fairness under latency."
              points={["Combo & ability systems", "Hit validation & lag compensation", "Clean VFX / SFX integration"]}
            />
            <Work
              tag="Simulators"
              title="Progression engines"
              body="Core loops, DataStore architecture, and monetization that scales without becoming unmaintainable."
              points={["Session-safe DataStore patterns", "Rebirth / prestige systems", "Pet, egg, inventory systems"]}
            />
            <Work
              tag="UI"
              title="Player interfaces"
              body="Inventories, hotbars, and menus that feel native to Roblox and still look intentional."
              points={["Responsive inventory systems", "Feedback that doesn’t fight the player", "Mobile + desktop ready"]}
            />
          </div>
        </section>

        <section id="approach" className="border-y border-line bg-panel">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="mb-4 text-xs font-bold tracking-[0.22em] text-mist">APPROACH</p>
            <h2 className="mb-12 text-4xl font-bold tracking-tight md:text-5xl">How the work happens.</h2>
            <div className="grid gap-10 md:grid-cols-4">
              <Step n="01" title="Scope clearly" body="Define exactly what the system needs to do and what success looks like before any code is written." />
              <Step n="02" title="Architecture first" body="Module boundaries, data flow, and ownership designed so the system stays maintainable." />
              <Step n="03" title="Build & iterate" body="Core functionality ships early. We refine feel, edge cases, and polish in the open." />
              <Step n="04" title="Hand-off clean" body="You get readable systems with clear extension points — not a black box." />
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-4 text-xs font-bold tracking-[0.22em] text-mist">SERVICES</p>
          <h2 className="mb-10 text-4xl font-bold tracking-tight md:text-5xl">Ways to work together.</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card title="Full system builds" body="End-to-end combat, horror, simulator, or UI systems — architecture through production-ready code." />
            <Card title="Architecture & refactor" body="Your systems are getting hard to extend. I restructure them so new features land cleanly." />
            <Card title="Feature implementation" body="You already have a foundation. You need one system designed and integrated properly." />
            <Card
              title="Ongoing collaboration"
              body="Longer-term work. I own systems and iterate with you as the game evolves."
              mark="Most common"
            />
          </div>
          <p className="mt-10 text-center text-sm leading-relaxed text-mist">
            Accepted: <span className="font-semibold text-stone">Robux</span>
            <span className="mx-2 text-mist">·</span>
            <span className="font-semibold text-stone">Gift Cards</span>
            <br />
            Clear scope before work begins. No surprise invoices.
          </p>
        </section>

        <section id="contact" className="px-6 pb-24">
          <div className="mx-auto max-w-2xl border border-line bg-panel px-6 py-14 md:px-12">
            <p className="mb-4 text-center text-xs font-bold tracking-[0.22em] text-mist">CONTACT</p>
            <h2 className="text-center text-4xl font-bold tracking-tight">Tell me what you’re building.</h2>
            <p className="mx-auto mt-5 max-w-md text-center text-base leading-relaxed text-ash">
              Game, the system you need, and any deadline. I’ll tell you if I’m the right fit and how I’d
              approach it.
            </p>
            <div className="mt-10">
              <Row platform="Discord" handle="romeothestar" note="Only contact" />
            </div>
            <p className="mt-8 text-center text-sm text-mist">
              Message romeothestar. Include the game, the system, and any deadline.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
          <span className="text-sm font-bold tracking-[0.22em]">ROMEO</span>
          <span className="text-sm text-mist">Full-stack Luau systems</span>
        </div>
      </footer>
    </div>
  );
}

function Cred({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-bold tracking-[0.18em] text-mist">{label.toUpperCase()}</p>
      <p className="mt-1 text-sm font-medium text-stone">{value}</p>
    </div>
  );
}

function Stat({ strong, label }: { strong: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-lg font-bold text-stone">{strong}</p>
      <p className="mt-1 text-xs text-mist">{label}</p>
    </div>
  );
}

function Work({
  tag,
  title,
  body,
  points,
}: {
  tag: string;
  title: string;
  body: string;
  points: string[];
}) {
  return (
    <article className="grid gap-3 py-10 md:grid-cols-12 md:gap-8">
      <p className="text-xs font-bold tracking-[0.16em] text-mist md:col-span-2">{tag.toUpperCase()}</p>
      <div className="md:col-span-10">
        <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-ash">{body}</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {points.map((p) => (
            <li key={p} className="text-sm text-mist">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.16em] text-mist">{n}</p>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ash">{body}</p>
    </div>
  );
}

function Card({ title, body, mark }: { title: string; body: string; mark?: string }) {
  return (
    <article className="lift relative border border-line bg-panel-2 p-7">
      {mark ? (
        <span className="absolute right-5 top-5 text-[11px] font-bold tracking-[0.14em] text-mist">
          {mark.toUpperCase()}
        </span>
      ) : null}
      <h3 className="pr-24 text-lg font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ash">{body}</p>
    </article>
  );
}

function Row({ platform, handle, note }: { platform: string; handle: string; note: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 border border-line bg-ink px-5 py-4">
      <div className="min-w-0">
        <p className="text-[11px] font-bold tracking-[0.16em] text-mist">{platform.toUpperCase()}</p>
        <p className="mt-1 truncate text-base font-semibold">{handle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <p className="hidden text-sm text-ash sm:block">{note}</p>
        <button
          type="button"
          onClick={copy}
          className="press inline-flex h-10 items-center gap-2 border border-line px-3 text-sm font-semibold text-stone hover:bg-stone hover:text-ink"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
