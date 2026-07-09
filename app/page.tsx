import Link from "next/link";

const steps = [
  {
    n: "01",
    title: "Describe your waste",
    body: "Tell us what you do and what you throw away — or snap a photo of the pile out back. Either works.",
  },
  {
    n: "02",
    title: "AI analyzes it",
    body: "Gemini identifies the material, quantity, and quality of your waste stream in seconds.",
  },
  {
    n: "03",
    title: "Get product ideas",
    body: "See specific products you could make from it, with a step-by-step transformation process for each.",
  },
  {
    n: "04",
    title: "Download your report",
    body: "Walk away with estimated business value, environmental impact, and tutorials to get started today.",
  },
];

const features = [
  {
    title: "Waste-to-product matching",
    body: "AI maps your exact waste stream to real products businesses are already selling.",
    icon: (
      <path d="M4 4l6 6M20 4l-6 6M4 20l6-6M20 20l-6-6M12 12v.01" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Photo or text input",
    body: "Describe your waste in a sentence, or upload a photo. No forms to wrestle with.",
    icon: <path d="M4 7h3l2-3h6l2 3h3v13H4V7zM12 17a4 4 0 100-8 4 4 0 000 8z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Value estimates",
    body: "See a realistic revenue range for each opportunity, not just a vague 'go green' pitch.",
    icon: <path d="M12 2v20M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Environmental impact",
    body: "See landfill diverted and emissions avoided for every recommendation, in plain numbers.",
    icon: <path d="M12 2C8 6 5 10 5 14a7 7 0 0014 0c0-4-3-8-7-12z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Guided tutorials",
    body: "Every recommendation comes with real YouTube walkthroughs so your team can actually start.",
    icon: <path d="M8 5v14l11-7z" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Downloadable report",
    body: "Export a clean, shareable report for your team, investors, or sustainability filing.",
    icon: <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

export default function LandingPage() {
  return (
    <>
      {/* ---------------- Header ---------------- */}
      <input type="checkbox" id="nav-toggle" className="peer hidden" />
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-money-600 text-sm font-bold text-paper">
              W
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              WasteMoney <span className="text-money-400">AI</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
            <a href="#how-it-works" className="transition-colors hover:text-foreground">How it works</a>
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#impact" className="transition-colors hover:text-foreground">Impact</a>
          </nav>

          <div className="hidden md:block">
            <Link href="/app" className="btn-primary text-sm">
              Analyze my waste
            </Link>
          </div>

          <label
            htmlFor="nav-toggle"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border md:hidden"
            aria-label="Toggle menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </label>
        </div>

        <div className="hidden flex-col gap-4 border-t border-border px-6 py-5 peer-checked:flex md:hidden">
          <a href="#how-it-works" className="text-sm text-muted">How it works</a>
          <a href="#features" className="text-sm text-muted">Features</a>
          <a href="#impact" className="text-sm text-muted">Impact</a>
          <Link href="/app" className="btn-primary w-full text-sm">Analyze my waste</Link>
        </div>
      </header>

      <main>
        {/* ---------------- Hero ---------------- */}
        <section className="bg-ledger money-glow relative overflow-hidden px-6 pb-24 pt-20 md:pt-28">
          <div className="mx-auto max-w-4xl text-center">
            <span className="badge-money">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="9" strokeLinecap="round" />
                <path d="M12 7v10M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1.1 3 2.5-1.3 2.5-3 2.5-3 1.1-3 2.5 1.3 2.5 3 2.5 3-1.1 3-2.5" strokeLinecap="round" />
              </svg>
              Powered by Gemini AI
            </span>

            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
              Turn waste into{" "}
              <span className="text-gradient-money italic">wealth</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
              Describe your business waste, and WasteMoney AI shows you exactly what
              to build from it — with a process, a price tag, and a place to start.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/app" className="btn-primary w-full sm:w-auto">
                Analyze my waste — free
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <a href="#how-it-works" className="btn-secondary w-full sm:w-auto">
                See how it works
              </a>
            </div>

            <p className="mt-4 text-xs text-muted-2">
              No signup required. Your data stays on your device.
            </p>
          </div>

          {/* Signature graphic: leaf resolving into a banknote */}
          <div className="mx-auto mt-16 flex max-w-3xl justify-center">
            <svg
              width="280"
              height="140"
              viewBox="0 0 280 140"
              fill="none"
              className="opacity-90"
              aria-hidden="true"
            >
              <rect x="10" y="30" width="260" height="80" rx="10" stroke="var(--gold-500)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="140" cy="70" r="34" stroke="var(--money-400)" strokeWidth="1.5" />
              <text x="140" y="78" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="20" fill="var(--gold-400)">$</text>
              <path
                d="M40 70c0-16 12-28 28-28-4 14-4 26 0 40-16 0-28-12-28-28-4 14-4 26 0 40-16 0-28-12-28-28"
                stroke="var(--money-500)"
                strokeWidth="1.5"
                fill="none"
                transform="translate(-4, -14) scale(0.9)"
              />
              <path d="M220 46c10 6 16 15 16 24s-6 18-16 24" stroke="var(--money-500)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        </section>

        {/* ---------------- How it works ---------------- */}
        <section id="how-it-works" className="border-t border-border px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
                From waste bin to business plan in four steps
              </h2>
              <p className="mt-3 text-muted">
                The whole process runs in one sitting — no consultants, no guesswork.
              </p>
            </div>

            <ol className="mt-14 grid gap-0 md:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.n} className="relative px-0 py-6 md:px-6 md:py-0">
                  {i !== 0 && (
                    <hr className="divider-ledger mb-6 md:hidden" />
                  )}
                  {i !== 0 && (
                    <div className="divider-ledger absolute left-0 top-6 hidden h-px w-full md:block" style={{ width: "100%", transform: "translateX(-50%)" }} />
                  )}
                  <span className="font-mono text-sm font-semibold text-gold-500">{step.n}</span>
                  <h3 className="mt-3 font-display text-xl font-medium">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- Features ---------------- */}
        <section id="features" className="border-t border-border bg-background-elevated px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
                Everything you need to make the case
              </h2>
              <p className="mt-3 text-muted">
                Built for the person who has to justify the idea to a manager, a board, or themselves.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} className="card-dark p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-money-900 text-money-400">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {f.icon}
                    </svg>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Impact / stats ---------------- */}
        <section id="impact" className="border-t border-border px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="card-paper grid gap-10 p-10 sm:grid-cols-3 md:p-14">
              <div>
                <p className="stat-number text-4xl">2–3</p>
                <p className="mt-2 text-sm text-paper-muted">Product ideas generated per waste stream, on average</p>
              </div>
              <div>
                <p className="stat-number text-4xl">&lt; 2 min</p>
                <p className="mt-2 text-sm text-paper-muted">From describing your waste to a full report</p>
              </div>
              <div>
                <p className="stat-number text-4xl">$0</p>
                <p className="mt-2 text-sm text-paper-muted">Cost to try it — no account needed to get started</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- CTA ---------------- */}
        <section className="bg-ledger relative overflow-hidden border-t border-border px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
              Your waste bin has a business plan hiding in it.
            </h2>
            <p className="mt-3 text-muted">
              Describe what you're throwing away. We'll tell you what it's worth.
            </p>
            <div className="mt-8">
              <Link href="/app" className="btn-primary">
                Analyze my waste — free
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- Footer ---------------- */}
      <footer className="border-t border-border px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-2 md:flex-row">
          <span>© {new Date().getFullYear()} WasteMoney AI. Turn waste into wealth.</span>
          <span>Built with Gemini AI</span>
        </div>
      </footer>
    </>
  );
}