import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { recommendChecks } from "@/lib/advisor.functions";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Loader2,
  Check,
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
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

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
      { property: "og:image", content: "https://www.ichsolutions.in/og-image.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.ichsolutions.in/og-image.png" },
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
    preparation: [
      "Candidate’s full name and employer name",
      "Role, employment dates and employee ID if available",
      "HR or payroll contact details, if known",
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
    preparation: [
      "Candidate’s name as recorded by the institution",
      "Institution, qualification, year and roll or enrolment number if available",
      "Certificate or marksheet copy, if needed for the agreed check",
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
    preparation: [
      "Reference’s name, role, organization and contact details",
      "Candidate’s relationship to the reference and employment period",
      "Written candidate consent before the reference is contacted",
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
    preparation: [
      "Candidate’s full name and date of birth",
      "Government ID type and relevant details, as agreed for the check",
      "A clear document copy only if needed for the agreed check",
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
    preparation: [
      "Complete current and/or permanent address in scope",
      "Dates the candidate lived there, if relevant",
      "Digital supporting address record if available; no doorstep visit",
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
    preparation: [
      "Candidate’s full legal name and identifying details needed to distinguish records",
      "Relevant locations or court scope, if available and agreed",
      "Written consent naming the criminal-record check before work begins",
    ],
    tone: "accent" as const,
  },
];

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Brief & consent",
    desc: "We scope the checks and collect candidate consent.",
    detail:
      "Share the roles, volume and checks you need. Each candidate provides written consent for the specific checks before verification begins.",
  },
  {
    n: "02",
    title: "Digital verification",
    desc: "Sources are contacted and records cross-checked online.",
    detail:
      "The requested checks are carried out remotely through digital records and source contacts. No field visits are conducted.",
  },
  {
    n: "03",
    title: "Review & flag",
    desc: "Findings are reviewed, discrepancies flagged clearly.",
    detail:
      "Source responses are compared with the information provided, and any difference is clearly recorded for your review.",
  },
  {
    n: "04",
    title: "Signed report",
    desc: "A clean, decision-ready report delivered to you.",
    detail:
      "You receive a documented report summarizing the checks performed, their source outcomes and any discrepancies found.",
  },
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-10 mx-auto max-w-7xl px-6 pt-6">
      <div className="glass rounded-2xl px-5 py-3">
        <nav aria-label="Main navigation" className="flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2">
            <img
              src="/og-image.png"
              alt="ICH Solutions logo"
              width={96}
              height={96}
              className="size-16 shrink-0 rounded-lg object-contain sm:size-24"
            />
          </a>
          <div className="hidden items-center gap-8 text-sm text-foreground/70 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} className="transition-colors hover:text-foreground" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#enquiry"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-foreground"
            >
              Start an enquiry
            </a>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="md:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!menuOpen}
          className="grid gap-1 border-t border-foreground/10 pt-3 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="rounded-lg px-3 py-2.5 text-sm text-foreground/75 transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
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
  const [expandedService, setExpandedService] = useState<string | null>(null);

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
            <article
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
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className={`relative mt-3 w-fit justify-start px-2 ${isPrimary ? "text-primary" : "text-accent"}`}
                aria-expanded={expandedService === s.n}
                aria-controls={`service-details-${s.n}`}
                onClick={() => setExpandedService((current) => current === s.n ? null : s.n)}
              >
                {expandedService === s.n ? "Hide preparation details" : "What to prepare"}
                <ChevronDown className={`transition-transform ${expandedService === s.n ? "rotate-180" : ""}`} />
              </Button>
              <div
                id={`service-details-${s.n}`}
                hidden={expandedService !== s.n}
                className="relative mt-1 border-l-2 border-primary/40 pl-3"
              >
                <h4 className="text-xs font-semibold uppercase text-foreground/70">Helpful to prepare</h4>
                <ul className="mt-2 space-y-1.5">
                  {s.preparation.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-foreground/70">
                      <Check className="mt-1 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <section aria-labelledby="consent-guide-title" className="glass mt-8 rounded-2xl p-5 sm:p-7">
        <div className="flex items-start gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 id="consent-guide-title" className="font-display text-xl font-semibold sm:text-2xl">
              Consent comes before verification
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground/65">
              Tell each candidate which checks are requested. Obtain their written consent naming those checks, then share it with only the information needed for the agreed scope. Verification starts after consent is received; any added check needs to be agreed and covered by written consent first.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 border-t border-foreground/10 pt-5 sm:grid-cols-3">
          {[
            { step: "01", title: "Agree the scope", detail: "Choose the checks relevant to the role and confirm them with the candidate." },
            { step: "02", title: "Get written consent", detail: "The candidate’s written consent should identify the checks requested." },
            { step: "03", title: "Share and begin", detail: "Provide the consent and necessary details before work starts. No field visits are conducted." },
          ].map(({ step, title, detail }) => (
            <div key={step} className="flex gap-3">
              <span className="font-display text-sm font-bold text-primary">{step}</span>
              <div>
                <h4 className="text-sm font-semibold">{title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-foreground/60">{detail}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 border-t border-foreground/10 pt-4 text-xs leading-relaxed text-foreground/55">
          The preparation lists are a starting point, not a document demand. Exact details depend on the selected check and available source; confirm the scope with ICH Solutions before sharing candidate records.
        </p>
      </section>
    </section>
  );
}

function WhySpecialist() {
  return (
    <section id="why" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-20 md:py-24">
      <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="glass relative h-full overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-accent" />
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <ShieldCheck className="size-4" /> Why a specialist
          </span>
          <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Deep BGV expertise. Built for 100% compliance.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-foreground/75 sm:text-lg">
            Background verification is the work—not an add-on. ICH Solutions is a specialist practice shaped by experience training teams across BGV, customer service and e-commerce. That training-led perspective brings structure to each case: a clearly scoped brief, consistent verification steps, careful review and findings explained in plain language.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/65">
            From employment and education records to identity, address, references and online criminal-record checks, the work is handled remotely with candidate consent and a documented trail. No field visits, no unclear hand-offs—just a direct line to the specialist responsible for your checks.
          </p>
          <div className="mt-8 grid gap-5 border-t border-foreground/10 pt-7 sm:grid-cols-2">
            {[
              {
                title: "One point of accountability",
                detail: "Your brief, source follow-ups and final report stay with one specialist from start to finish.",
              },
              {
                title: "A consistent method",
                detail: "Each check follows a clear scope, source review and findings process rather than assumptions.",
              },
              {
                title: "Remote by design",
                detail: "All offered checks are handled digitally; ICH Solutions does not conduct field or doorstep visits.",
              },
              {
                title: "Consent before contact",
                detail: "Written candidate consent for the requested checks comes before verification begins.",
              },
            ].map(({ title, detail }) => (
              <div key={title} className="flex gap-3">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3.5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-foreground/10 pt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-xl font-semibold">Six checks, handled remotely</h3>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Verification scope
              </span>
            </div>
            <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                { title: "Employment", icon: Briefcase, detail: "Role and employment dates checked with the source employer." },
                { title: "Education", icon: GraduationCap, detail: "Qualification and institution details checked with the issuer." },
                { title: "References", icon: MessagesSquare, detail: "Work-related feedback gathered from a stated reference." },
                { title: "Identity", icon: Fingerprint, detail: "ID details and consistency reviewed digitally." },
                { title: "Address", icon: Home, detail: "Address details reviewed through digital records; no field visit." },
                { title: "Criminal record", icon: Gavel, detail: "Online court-record checks, with written candidate consent." },
              ].map(({ title, icon: Icon, detail }) => (
                <div key={title} className="flex gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-display text-sm font-semibold">{title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/60">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-4 lg:h-full lg:grid lg:grid-rows-[minmax(0,1fr)_auto]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-rows-2">
            {[
              {
                k: "Compliance",
                v: "100%",
                icon: ShieldCheck,
                desc: "A clear record of what was requested, checked and reported.",
                proof:
                  "Each case gets its own reference ID. The file records the agreed check scope, candidate consent, source contacted, date and method of contact, response received and final outcome. That creates a traceable path from the original brief to the report—not just a result without context.",
                details: ["Case reference, scope and consent", "Source, contact date and response", "Outcome linked to the original request"],
              },
              {
                k: "Quality",
                v: "Zero-gap",
                icon: BadgeCheck,
                desc: "Source responses are compared with the details provided.",
                proof:
                  "If a stated tenure or degree differs from the source record, the report identifies the detail that differs and what the source confirmed. Unclear or unavailable information is kept distinct from a confirmed discrepancy, so your team can review the finding with its context.",
                details: ["Employment dates checked against source", "Education details checked with issuer", "Unclear results kept distinct from mismatches"],
              },
              {
                k: "Speed",
                v: "Fast TAT",
                icon: Zap,
                desc: "Remote coordination keeps each check moving without field-visit scheduling.",
                proof:
                  "Once the brief and written consent are in place, checks can be initiated the same day. Source follow-ups happen digitally, and progress depends on how quickly employers, institutions and record sources respond—without adding travel or doorstep-visit delays.",
                details: ["Digital source follow-ups", "No travel or doorstep-visit scheduling", "Timing depends on source response"],
              },
              {
                k: "Trust",
                v: "Consent-first",
                icon: UserCheck,
                desc: "The requested checks are clear to the candidate before work begins.",
                proof:
                  "Written consent lists the specific checks before verification begins. Candidate information is used in the context of those checks, and any differences found are reported factually for your review—supporting a transparent process for both the candidate and hiring team.",
                details: ["Specific checks named in advance", "Written consent before verification", "Findings shared factually for review"],
              },
            ].map(({ k, v, icon: Icon, desc, proof, details }) => (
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
                <p className="mt-3 border-l-2 border-primary/40 pl-3 text-sm leading-relaxed text-foreground/75">
                  {proof}
                </p>
                <ul className="mt-4 grid gap-2 border-t border-foreground/10 pt-4">
                  {details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/65">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass rounded-2xl p-6">
              <div className="font-display text-3xl font-bold text-accent">100%</div>
              <div className="mt-1 text-sm font-semibold text-foreground/75">Remote &amp; digital</div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                Checks are coordinated online through digital records and source contacts. No physical field or doorstep visits.
              </p>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="font-display text-3xl font-bold text-accent">Chennai</div>
              <div className="mt-1 text-sm font-semibold text-foreground/75">Based, nationwide reach</div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/60">
                A Chennai-based specialist practice coordinating digital verification for hiring teams across India.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const [activeStep, setActiveStep] = useState("01");
  const selectedStep = PROCESS_STEPS.find((step) => step.n === activeStep);

  return (
    <section id="process" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">How it works</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-4">
        {PROCESS_STEPS.map((step) => (
          <Button
            key={step.n}
            type="button"
            variant="ghost"
            aria-pressed={activeStep === step.n}
            onClick={() => setActiveStep(step.n)}
            className={`glass h-auto min-h-36 w-full flex-col items-start whitespace-normal rounded-2xl bg-transparent p-6 text-left transition hover:bg-foreground/5 ${activeStep === step.n ? "bg-primary/10 ring-2 ring-primary/70" : "hover:ring-1 hover:ring-foreground/25"}`}
          >
            <span className="font-display text-sm font-semibold text-primary">Step {step.n}</span>
            <span className="mt-3 font-display text-lg font-semibold">{step.title}</span>
            <span className="mt-2 text-sm font-normal text-foreground/55">{step.desc}</span>
          </Button>
        ))}
      </div>
      {selectedStep && (
        <div aria-live="polite" className="mt-5 flex items-start gap-3 border-l-2 border-primary/60 py-2 pl-4">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h3 className="font-display font-semibold">{selectedStep.title}</h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-foreground/65">{selectedStep.detail}</p>
          </div>
        </div>
      )}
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
  const exampleBriefs = [
    "We're hiring 8 software engineers in Chennai and Bengaluru. We need to confirm their employment and education history.",
    "We're hiring 12 customer support associates across Tamil Nadu and need identity and address checks alongside employment verification.",
    "We're bringing on 20 graduate operations trainees in Chennai. Which checks would help us review education and references?",
  ];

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
        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase text-foreground/55">Example hiring briefs</p>
          <div className="flex flex-wrap gap-2">
            {exampleBriefs.map((brief, index) => (
              <Button
                key={brief}
                type="button"
                variant="outline"
                size="sm"
                className="h-auto whitespace-normal rounded-full px-3 py-2 text-left text-xs leading-relaxed"
                onClick={() => {
                  setDescription(brief);
                  setError(null);
                  setResult(null);
                }}
              >
                Example {index + 1}
              </Button>
            ))}
          </div>
          <p className="mt-2 text-sm text-foreground/60">
            {exampleBriefs.find((brief) => brief === description) ?? "Choose a sample brief or describe your own hiring needs."}
          </p>
        </div>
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
              <a
                href={`mailto:contact@ichsolutions.in?subject=${encodeURIComponent("Background verification enquiry")}&body=${encodeURIComponent(`Hi ICH Solutions,\n\n${result.summary}\n\nChecks I would like to discuss:\n${result.recommended.map((r) => `- ${r.check}`).join("\n")}\n\nThanks,\n`)}`}
                aria-disabled={result.recommended.length === 0}
                onClick={(event) => {
                  if (result.recommended.length === 0) event.preventDefault();
                }}
                className={`mt-4 inline-flex items-center gap-2 rounded-xl border border-primary/50 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${result.recommended.length === 0 ? "pointer-events-none opacity-50" : ""}`}
              >
                <Mail className="size-4" /> Email these checks
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Enquiry() {
  return (
    <section id="enquiry" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-16">
      <div className="glass rounded-3xl p-8 md:p-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Start your enquiry.
            </h2>
            <p className="mt-4 text-foreground/60">
              Review the available checks below, then call or email us with the service you need and
              a few details about your hiring requirements.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Mail className="size-4" />
                </span>
                <a
                  href={`mailto:contact@ichsolutions.in?subject=${encodeURIComponent("Background verification enquiry")}&body=${encodeURIComponent("Hi ICH Solutions,\n\nContact Name:\nPhone number:\nCompany:\nRoles being hired:\nNumber of candidates:\nChecks required:\nPreferred start date:\n\nThanks,\n")}`}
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
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Linkedin className="size-4" aria-hidden="true" />
                </span>
                <a
                  href="https://www.linkedin.com/company/ich-solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ICH Solutions on LinkedIn"
                  className="inline-flex min-h-9 items-center rounded text-foreground/75 underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  ICH Solutions on LinkedIn
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Linkedin className="size-4" aria-hidden="true" />
                </span>
                <a
                  href="https://www.linkedin.com/in/karthik-raj-ichsolutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Karthik Raj on LinkedIn"
                  className="inline-flex min-h-9 items-center rounded text-foreground/75 underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Connect with Karthik Raj, Founder
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-foreground/10 pt-6">
              <h3 className="font-display text-xl font-semibold">What each check verifies</h3>
              <p className="mt-2 text-sm text-foreground/60">
                Six focused checks, matched to the role and handled remotely.
              </p>
              <ul className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                {[
                  {
                    icon: Briefcase,
                    title: "Employment",
                    detail: "Employer sources confirm role, dates and tenure.",
                  },
                  {
                    icon: GraduationCap,
                    title: "Education",
                    detail: "Qualifications and institutions checked against issuing records.",
                  },
                  {
                    icon: MessagesSquare,
                    title: "References",
                    detail: "Structured conversations confirm work relationships and feedback.",
                  },
                  {
                    icon: Fingerprint,
                    title: "Identity",
                    detail: "Government ID authenticity and document details are reviewed.",
                  },
                  {
                    icon: Home,
                    title: "Address",
                    detail: "Digital address records are checked without a doorstep visit.",
                  },
                  {
                    icon: Gavel,
                    title: "Criminal record",
                    detail: "Online court records only, reviewed remotely.",
                  },
                ].map(({ icon: Icon, title, detail }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-foreground/55">
                        {detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-l-2 border-primary/50 pl-3 text-xs leading-relaxed text-foreground/60">
                Written candidate consent is required before checks begin. No field visits are conducted.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold">Available verification services</h3>
            <p className="mt-2 text-sm text-foreground/60">
              Tell us which check or combination of checks you need. Every service is remote and
              digital; candidate consent is required before checks begin.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li
                  key={service.n}
                  className="flex items-start gap-3 rounded-xl border border-foreground/15 bg-foreground/5 p-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                    <service.icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{service.title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-foreground/55">
                      {service.desc}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-foreground/60">
              When you contact us, include your contact details, company, roles, candidate volume,
              and required checks so we can understand your request.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:contact@ichsolutions.in?subject=${encodeURIComponent("Background verification enquiry")}&body=${encodeURIComponent("Hi ICH Solutions,\n\nContact Name:\nPhone number:\nCompany:\nRoles being hired:\nNumber of candidates:\nChecks required:\nPreferred start date:\n\nThanks,\n")}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 font-display text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Mail className="size-4" aria-hidden="true" /> Email your request
              </a>
              <a
                href="tel:+917339337858"
                className="inline-flex items-center gap-2 rounded-xl border border-foreground/20 bg-foreground/5 px-5 py-3 text-sm font-semibold text-foreground/85 transition hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Phone className="size-4" aria-hidden="true" /> Call to discuss
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="relative z-10 mx-auto max-w-7xl px-6 py-10 text-sm text-foreground/40">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-semibold text-foreground/70">ICH Solutions</span>
          <a
            href="https://www.linkedin.com/company/ich-solutions"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ICH Solutions on LinkedIn"
            className="grid size-8 place-items-center rounded-lg bg-primary/15 text-primary transition-colors hover:bg-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Linkedin className="size-4" aria-hidden="true" />
          </a>
        </div>
        <span>
          © {new Date().getFullYear()} ICH Solutions · Chennai, India · All verifications conducted
          with consent.
        </span>
      </div>
    </footer>
  );
}
