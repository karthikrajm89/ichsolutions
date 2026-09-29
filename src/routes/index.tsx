import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { recommendChecks } from "@/lib/advisor.functions";
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  Check,
  X,
  Briefcase,
  GraduationCap,
  MessagesSquare,
  Fingerprint,
  Home,
  Gavel,
  ShieldCheck,
  BadgeCheck,
  Zap,
  UserCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ICH Solutions — Background Verification, Done Right, Remotely" },
      {
        name: "description",
        content:
          "Specialist, fully remote background verification for HR teams across India — employment, education, reference, identity, address and criminal record checks, delivered from Chennai.",
      },
      {
        property: "og:title",
        content: "ICH Solutions — Background Verification, Done Right, Remotely",
      },
      {
        property: "og:description",
        content:
          "Six digital checks, one clear report. A solo BGV specialist practice in Chennai serving HR teams and hiring managers across India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Compliance", href: "#compliance" },
];

const SERVICES = [
  {
    n: "01",
    icon: Briefcase,
    title: "Employment verification",
    desc: "Confirmed directly with the employer's HR or payroll team — no guesswork, no assumptions.",
    verifies: [
      "Designation and role actually held",
      "Employment dates and tenure",
      "Reason for leaving and rehire eligibility",
    ],
    tone: "primary" as const,
  },
  {
    n: "02",
    icon: GraduationCap,
    title: "Education verification",
    desc: "Credentials validated at the source — with the university, board or issuing body itself.",
    verifies: [
      "Degree, diploma or certification earned",
      "Institution, roll number and year of passing",
      "Authenticity of marksheets and certificates",
    ],
    tone: "accent" as const,
  },
  {
    n: "03",
    icon: MessagesSquare,
    title: "Reference checks",
    desc: "Structured, consistent interviews — not a casual phone call with a friendly name.",
    verifies: [
      "Reporting relationship and direct interaction",
      "Performance, strengths and work ethic",
      "Reference identity and independence",
    ],
    tone: "primary" as const,
  },
  {
    n: "04",
    icon: Fingerprint,
    title: "Identity verification",
    desc: "Government ID checked for authenticity, then cross-matched across every document in the file.",
    verifies: [
      "Government ID authenticity (Aadhaar, PAN, passport)",
      "Name and date-of-birth consistency across documents",
      "Signs of tampering, forgery or identity mismatch",
    ],
    tone: "accent" as const,
  },
  {
    n: "05",
    icon: Home,
    title: "Address verification",
    desc: "Residential and correspondence addresses confirmed through digital records — fully remote, no doorstep visits.",
    verifies: [
      "Current residential address",
      "Permanent address on official records",
      "Consistency with documents provided",
    ],
    tone: "primary" as const,
  },
  {
    n: "06",
    icon: Gavel,
    title: "Criminal record",
    desc: "Searched through official court and record databases — with written consent, handled with care.",
    verifies: [
      "Litigation history in court records",
      "Judgments and pending cases, if any",
      "Clear or adverse findings, clearly marked",
    ],
    tone: "accent" as const,
  },
];

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Brief & consent",
    desc: "We scope the checks and collect candidate consent.",
  },
  {
    n: "02",
    title: "Digital verification",
    desc: "Sources are contacted and records cross-checked online.",
  },
  {
    n: "03",
    title: "Review & flag",
    desc: "Findings are reviewed, discrepancies flagged clearly.",
  },
  {
    n: "04",
    title: "Signed report",
    desc: "A clean, decision-ready report delivered to you.",
  },
];

const SERVICE_OPTIONS = [
  "Employment verification",
  "Education verification",
  "Reference checks",
  "Identity verification",
  "Address verification",
  "Criminal record check",
];

function IndexPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background font-body text-foreground">
      {/* ambient light */}
      <div className="ambient-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-24 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[520px] rounded-full bg-accent/20 blur-[120px]" />

      <SiteNav />

      <main className="relative z-10">
        <Hero />
        <Services />
        <WhySpecialist />
        <Process />
        <Compliance />
        <Advisor />
        <Enquiry />
      </main>

      <SiteFooter />
    </div>
  );
}

function SiteNav() {
  return (
    <header className="relative z-10 mx-auto max-w-7xl px-6 pt-6">
      <nav className="glass flex items-center justify-between rounded-2xl px-5 py-3">
        <a href="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent font-display text-lg font-bold text-primary-foreground">
            I
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">ICH Solutions</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-foreground/70 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="transition-colors hover:text-foreground" href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#enquiry"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-foreground"
        >
          Start an enquiry
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const checks = [
    { label: "Employment history", status: "Verified", tone: "text-primary" },
    { label: "Education credentials", status: "Verified", tone: "text-primary" },
    { label: "Criminal record", status: "Reviewing", tone: "text-accent" },
    { label: "Identity & address", status: "Queued", tone: "text-foreground/40" },
  ];

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" /> Remote · Digital BGV
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-6xl">
            Background checks that move at the speed of{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              hiring
            </span>
            .
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/65">
            ICH Solutions is a specialist background verification practice in Chennai. Six digital
            checks, delivered end-to-end online — no office visits, no paper trails.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#enquiry"
              className="rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 font-display font-semibold text-primary-foreground"
            >
              Request a quote
            </a>
            <a
              href="#services"
              className="rounded-xl border border-foreground/15 bg-foreground/5 px-6 py-3 font-display font-semibold text-foreground/90"
            >
              Explore services
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-8">
            <div>
              <div className="font-display text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-foreground/50">compliance</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-primary">6</div>
              <div className="text-sm text-foreground/50">check types</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-primary">Remote</div>
              <div className="text-sm text-foreground/50">fast digital delivery</div>
            </div>
          </div>
        </div>

        {/* kinetic glass panel */}
        <div className="relative">
          <div className="glass absolute -right-6 -top-6 hidden h-full w-full rotate-6 rounded-3xl md:block" />
          <div className="glass relative rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-foreground/50">
                Verification status
              </span>
              <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                In progress
              </span>
            </div>
            <div className="mt-5 space-y-3">
              {checks.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center justify-between rounded-xl bg-foreground/5 px-4 py-3"
                >
                  <span className="text-sm text-foreground/80">{c.label}</span>
                  <span className={`text-xs font-semibold ${c.tone}`}>{c.status}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-foreground/10">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Six checks. One digital workflow.
          </h2>
          <p className="mt-2 text-foreground/55">
            Every verification runs remotely, from brief to signed report.
          </p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {SERVICES.map((s) => {
          const isPrimary = s.tone === "primary";
          return (
            <div
              key={s.n}
              className={`glass group relative flex flex-col overflow-hidden rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-6 ${
                isPrimary ? "ring-1 ring-primary/35" : "ring-1 ring-accent/55"
              }`}
            >
              {/* group tint — cyan wash vs violet wash, kept subtle for text contrast */}
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-0 ${
                  isPrimary ? "bg-primary/[0.07]" : "bg-accent/[0.11]"
                }`}
              />
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
                  isPrimary
                    ? "bg-gradient-to-r from-transparent via-primary to-transparent"
                    : "bg-gradient-to-r from-transparent via-accent to-transparent"
                }`}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -right-1 -top-5 hidden select-none font-display text-[5.5rem] font-bold leading-none text-foreground/5 sm:block"
              >
                {s.n}
              </span>
              <div className="relative flex items-center gap-2.5 sm:gap-3">
                <div
                  className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors sm:size-12 ${
                    isPrimary
                      ? "bg-primary/15 text-primary group-hover:bg-primary/30"
                      : "bg-accent/30 text-accent group-hover:bg-accent/50"
                  }`}
                >
                  <s.icon className="size-4 sm:size-6" />
                </div>
                <h3 className="font-display text-base font-semibold leading-tight sm:text-xl">
                  {s.title}
                </h3>
              </div>
              <p className="relative mt-2.5 hidden text-sm text-foreground/55 sm:block">{s.desc}</p>
              <div className="relative mt-3 border-t border-foreground/10 pt-2.5 sm:mt-4 sm:pt-4">
                <div
                  className={`text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[11px] ${
                    isPrimary ? "text-primary" : "text-accent"
                  }`}
                >
                  What it verifies
                </div>
                <ul className="mt-1.5 space-y-1 sm:mt-2.5 sm:space-y-1.5">
                  {s.verifies.map((v) => (
                    <li key={v} className="flex gap-1.5 text-[13px] leading-snug text-foreground/75 sm:gap-2 sm:text-sm">
                      <Check
                        className={`mt-0.5 size-3 shrink-0 sm:size-3.5 ${
                          isPrimary ? "text-primary" : "text-accent"
                        }`}
                      />
                      {v}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function WhySpecialist() {
  return (
    <section id="why" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="glass rounded-3xl p-8">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Why a specialist
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Deep BGV expertise. Built for 100% compliance.
          </h2>
          <p className="mt-4 text-foreground/60">
            This isn't a side service. ICH Solutions is a specialist practice built entirely on
            background verification — shaped by hands-on experience training verification teams.
            Every check is compliant, quality-reviewed, delivered fast, and handled with the trust
            and reliability your hiring decisions deserve.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-foreground/70">
            <li className="flex gap-3">
              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
              Single-point accountability for every report
            </li>
            <li className="flex gap-3">
              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
              Consent-first, privacy-aware methodology
            </li>
            <li className="flex gap-3">
              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
              Direct specialist access, no hand-offs
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                k: "Compliance",
                v: "100%",
                icon: ShieldCheck,
                desc: "Every check runs on a documented, auditable trail.",
                proof:
                  "Each case gets its own reference ID, and every source contact is logged with date, method and outcome — ready to be shown in the final report.",
              },
              {
                k: "Quality",
                v: "Zero-gap",
                icon: BadgeCheck,
                desc: "Findings are cross-checked, never assumed.",
                proof:
                  "If a stated tenure or degree doesn't match the source record, the report flags the exact discrepancy and what the source confirmed instead.",
              },
              {
                k: "Speed",
                v: "Fast TAT",
                icon: Zap,
                desc: "Fully digital, so nothing waits on logistics.",
                proof:
                  "Checks are initiated the same day the brief and consent arrive — employers, universities and databases are contacted immediately.",
              },
              {
                k: "Trust",
                v: "Consent-first",
                icon: UserCheck,
                desc: "Candidates stay informed throughout.",
                proof:
                  "Every candidate signs a written consent form listing the exact checks before verification begins — no surprises for them or for you.",
              },
            ].map(({ k, v, icon: Icon, desc, proof }) => (
              <div key={k} className="glass rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <div className="font-display text-lg font-bold text-primary">{v}</div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-foreground/55">
                      {k}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/60">{desc}</p>
                <p className="mt-2 border-l-2 border-primary/40 pl-3 text-sm leading-relaxed text-foreground/75">
                  {proof}
                </p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass rounded-2xl p-6">
              <div className="font-display text-3xl font-bold text-accent">100%</div>
              <div className="mt-1 text-sm text-foreground/55">remote &amp; digital</div>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="font-display text-3xl font-bold text-accent">Chennai</div>
              <div className="mt-1 text-sm text-foreground/55">based, nationwide reach</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">How it works</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-4">
        {PROCESS_STEPS.map((step) => (
          <div key={step.n} className="glass rounded-2xl p-6">
            <div className="font-display text-sm font-semibold text-primary">Step {step.n}</div>
            <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-foreground/55">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Compliance() {
  return (
    <section id="compliance" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <div className="glass rounded-3xl p-8 md:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Compliance &amp; credentials
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">
              Built on consent, privacy and traceability.
            </h2>
            <p className="mt-3 max-w-2xl text-foreground/60">
              Every check is conducted with explicit candidate consent, follows data-protection best
              practice, and produces a fully documented, auditable trail. ICH Solutions is registered
              in India — MSME/Udyam and GST registered, based in Chennai, Tamil Nadu.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:flex-col">
            <span className="rounded-full border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm text-foreground/75">
              Consent-first
            </span>
            <span className="rounded-full border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm text-foreground/75">
              Data-protection aware
            </span>
            <span className="rounded-full border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm text-foreground/75">
              Auditable trail
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Advisor() {
  const recommend = useServerFn(recommendChecks);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    recommended: { check: string; reason: string }[];
    summary: string;
  } | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (description.trim().length < 15) {
      setError("Please describe your hiring needs in a sentence or two.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await recommend({ data: { description } });
      if (res.ok) setResult(res.result);
      else setError(res.error);
    } catch {
      setError("The assistant couldn't be reached. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function useInEnquiry() {
    if (!result) return;
    window.dispatchEvent(
      new CustomEvent("ich:prefill", {
        detail: { services: result.recommended.map((r) => r.check), message: result.summary },
      }),
    );
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
    toast.success("Recommended checks and summary added to your enquiry.");
  }

  return (
    <section id="advisor" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <div className="glass rounded-3xl p-8 md:p-12">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <Sparkles className="size-4" /> AI-powered check advisor
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
          Not sure which checks you need?
        </h2>
        <p className="mt-3 max-w-2xl text-foreground/60">
          Describe the roles you're hiring for, how many candidates and where they're based. We'll
          recommend relevant remote checks and draft your enquiry.
        </p>
        <form onSubmit={run} className="mt-6 space-y-3">
          <label htmlFor="advisor-desc" className="sr-only">
            Describe your hiring and verification needs
          </label>
          <textarea
            id="advisor-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={2000}
            rows={4}
            aria-invalid={!!error}
            aria-describedby={error ? "advisor-error" : undefined}
            placeholder="e.g. We're a Chennai fintech hiring 12 customer support agents and 2 finance analysts this month, mostly freshers from Tamil Nadu colleges."
            className="w-full rounded-xl border border-foreground/15 bg-foreground/5 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/40"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
              {loading ? "Analysing your needs…" : "Recommend checks"}
            </button>
            <span className="text-xs text-foreground/50">
              Suggestions only — we confirm scope with you before any work begins.
            </span>
          </div>
          <div aria-live="polite">
            {error && (
              <p id="advisor-error" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </div>
        </form>

        {result && (
          <div className="mt-8 grid gap-6 lg:grid-cols-2" aria-live="polite">
            <div>
              <h3 className="font-display text-lg font-semibold">Recommended checks</h3>
              {result.recommended.length === 0 ? (
                <p className="mt-3 text-sm text-foreground/60">
                  No matching checks found — try adding more detail about the roles.
                </p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {result.recommended.map((r) => (
                    <li
                      key={r.check}
                      className="rounded-xl border border-primary/30 bg-primary/10 p-4"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <Check className="size-4 text-primary" /> {r.check}
                      </div>
                      <p className="mt-1 text-sm text-foreground/65">{r.reason}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">Your enquiry summary</h3>
              <p className="mt-3 whitespace-pre-line rounded-xl border border-foreground/15 bg-foreground/5 p-4 text-sm text-foreground/75">
                {result.summary}
              </p>
              <button
                type="button"
                onClick={useInEnquiry}
                disabled={result.recommended.length === 0}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-primary/50 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
              >
                Use in my enquiry
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Enquiry() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string | undefined;
    email?: string | undefined;
    services?: string | undefined;
  }>({});
  const [lastServices, setLastServices] = useState<string[]>([]);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    services: [] as string[],
    message: "",
  });

  useEffect(() => {
    function onPrefill(e: Event) {
      const { services, message } = (e as CustomEvent<{ services: string[]; message: string }>)
        .detail;
      setForm((f) => ({ ...f, services, message }));
      setErrors((er) => ({ ...er, services: undefined }));
      setSent(false);
    }
    window.addEventListener("ich:prefill", onPrefill);
    return () => window.removeEventListener("ich:prefill", onPrefill);
  }, []);

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function toggleService(opt: string) {
    setForm((f) => ({
      ...f,
      services: f.services.includes(opt)
        ? f.services.filter((s) => s !== opt)
        : [...f.services, opt],
    }));
    if (errors.services) setErrors((er) => ({ ...er, services: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: { name?: string; email?: string; services?: string } = {};
    if (!form.name.trim()) errs.name = "Please add your name.";
    if (!form.email.trim()) {
      errs.email = "Please add your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (form.services.length === 0) errs.services = "Please select at least one service.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fix the highlighted fields.");
      // Move focus to the first invalid field so it's easy to find.
      if (errs.name) nameRef.current?.focus();
      else if (errs.email) emailRef.current?.focus();
      else servicesRef.current?.focus();
      return;
    }
    setLastServices(form.services);
    setSendFailed(false);
    setSubmitting(true);
    const { error } = await supabase.from("enquiries").insert({
      name: form.name.trim(),
      company: form.company.trim() || null,
      email: form.email.trim(),
      service: form.services.join(", "),
      message: form.message.trim() || null,
    });
    setSubmitting(false);
    if (error) {
      setSendFailed(true);
      toast.error("Couldn't send your enquiry. Please try again.");
      return;
    }
    setSent(true);
    toast.success("Enquiry sent — expect a reply within one business day.");
  }

  return (
    <section id="enquiry" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <div className="glass rounded-3xl p-8 md:p-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Start your enquiry.
            </h2>
            <p className="mt-4 text-foreground/60">
              Tell us who you're verifying and which checks you need. We'll respond with a scoped
              quote within one business day.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Mail className="size-4" />
                </span>
                <a
                  href={`mailto:contact@ichsolutions.in?subject=${encodeURIComponent("Background verification enquiry")}&body=${encodeURIComponent("Hi ICH Solutions,\n\nCompany:\nRoles being hired:\nNumber of candidates:\nChecks needed (employment / education / reference / identity / address / criminal record):\nCandidate locations:\nPreferred start date:\n\nThanks,\n")}`}
                  className="rounded text-foreground/75 underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  contact@ichsolutions.in
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Phone className="size-4" />
                </span>
                <a
                  href="tel:+917339337858"
                  className="rounded text-foreground/75 underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  +91 73393 37858
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <MapPin className="size-4" />
                </span>
                <span className="text-foreground/75">Chennai, Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {sent ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-foreground/15 bg-foreground/5 p-8 text-center">
              <CheckCircle2 className="size-10 text-primary" />
              <h3 className="font-display text-xl font-semibold">Enquiry received</h3>
              <p className="max-w-sm text-sm text-foreground/60">
                Thank you — your enquiry is in. You'll get a personal reply with scope, timeline and
                pricing within one business day.
              </p>
              {lastServices.length > 0 && (
                <div className="w-full max-w-sm rounded-xl border border-foreground/15 bg-foreground/5 p-4 text-left">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                    Services you requested
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {lastServices.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-foreground/80">
                        <Check className="size-3.5 shrink-0 text-primary" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {/* Screen-reader announcements for submission status */}
              <div aria-live="polite" className="sr-only">
                {submitting
                  ? "Sending your enquiry…"
                  : sent
                    ? "Your enquiry was sent successfully."
                    : sendFailed
                      ? "Your enquiry could not be sent. Please try again."
                      : ""}
              </div>
              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/50 bg-destructive/10 p-4"
                >
                  <p className="text-sm font-semibold text-destructive">
                    Please fix the following before sending:
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-destructive/90">
                    {errors.name && (
                      <li>
                        <a href="#enquiry-name" className="underline underline-offset-2 hover:text-destructive">
                          {errors.name}
                        </a>
                      </li>
                    )}
                    {errors.email && (
                      <li>
                        <a href="#enquiry-email" className="underline underline-offset-2 hover:text-destructive">
                          {errors.email}
                        </a>
                      </li>
                    )}
                    {errors.services && (
                      <li>
                        <a href="#enquiry-services" className="underline underline-offset-2 hover:text-destructive">
                          {errors.services}
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              )}
              {sendFailed && (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive"
                >
                  Your enquiry couldn't be sent — please check your connection and try again. Your
                  details and selected services are still here.
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <input
                    id="enquiry-name"
                    ref={nameRef}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                    className={`w-full rounded-xl border bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder-foreground/40 outline-none transition focus:border-primary ${
                      errors.name ? "border-destructive" : "border-foreground/15"
                    }`}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => {
                      update("name", e.target.value);
                      if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                    }}
                  />
                  {errors.name && (
                    <p id="enquiry-name-error" className="mt-1.5 text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    className="w-full rounded-xl border border-foreground/15 bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder-foreground/40 outline-none focus:border-primary"
                    placeholder="Company"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                  />
                </div>
              </div>
              <div>
                <input
                  id="enquiry-email"
                  ref={emailRef}
                  type="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "enquiry-email-error" : undefined}
                  className={`w-full rounded-xl border bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder-foreground/40 outline-none transition focus:border-primary ${
                    errors.email ? "border-destructive" : "border-foreground/15"
                  }`}
                  placeholder="Work email"
                  value={form.email}
                  onChange={(e) => {
                    update("email", e.target.value);
                    if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                  }}
                />
                {errors.email && (
                  <p id="enquiry-email-error" className="mt-1.5 text-xs text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
              <div
                id="enquiry-services"
                ref={servicesRef}
                tabIndex={-1}
                className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm text-foreground/70">
                    Services needed
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        form.services.length > 0
                          ? "bg-primary/20 text-primary"
                          : "bg-foreground/10 text-foreground/50"
                      }`}
                    >
                      {form.services.length}/{SERVICE_OPTIONS.length} selected
                    </span>
                  </span>
                  {form.services.length < SERVICE_OPTIONS.length ? (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((f) => ({ ...f, services: [...SERVICE_OPTIONS] }))
                      }
                      className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      Select all services
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, services: [] }))}
                      className="rounded-lg border border-foreground/25 bg-foreground/10 px-3 py-1.5 text-xs font-semibold text-foreground/75 transition hover:bg-foreground/15 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SERVICE_OPTIONS.map((opt) => {
                    const selected = form.services.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleService(opt)}
                        className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                          selected
                            ? "border-primary bg-primary/20 text-foreground ring-1 ring-primary/40 hover:bg-primary/25"
                            : "border-foreground/15 bg-foreground/5 text-foreground/60 hover:border-foreground/40 hover:bg-foreground/10 hover:text-foreground/90"
                        }`}
                      >
                        <span
                          className={`grid size-5 shrink-0 place-items-center rounded-md border transition ${
                            selected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-foreground/30"
                          }`}
                        >
                          {selected && <Check className="size-3.5" />}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {selected && (
                          <X aria-hidden className="size-3.5 shrink-0 text-foreground/45" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {errors.services && (
                  <p id="enquiry-services-error" className="mt-1.5 text-xs text-destructive">
                    {errors.services}
                  </p>
                )}
              </div>
              <textarea
                rows={3}
                className="w-full rounded-xl border border-foreground/15 bg-foreground/5 px-4 py-3 text-sm text-foreground placeholder-foreground/40 outline-none focus:border-primary"
                placeholder="What do you need verified?"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
              />
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent py-3 font-display font-semibold text-primary-foreground disabled:opacity-60"
              >
                {submitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
                {submitting ? "Sending…" : "Send enquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="relative z-10 mx-auto max-w-7xl px-6 py-10 text-sm text-foreground/40">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="font-display font-semibold text-foreground/70">ICH Solutions</span>
        <span>
          © {new Date().getFullYear()} ICH Solutions · Chennai, India · All verifications conducted
          with consent.
        </span>
      </div>
    </footer>
  );
}
