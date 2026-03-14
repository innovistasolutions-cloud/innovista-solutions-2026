import { Link } from "wouter";
import {
  ArrowRight, AlertTriangle, TrendingUp, Users, Zap, BarChart3,
  CheckCircle, Clock, Target, ChevronRight, Star, Activity,
  Cpu, Shield, DollarSign, RefreshCw, UserX, Settings,
  TrendingDown, AlertCircle, Minus, Award
} from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const BANNER_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663393455251/FeEF2istu5YTV25RKDN8QK/Innovista_logo_banner_2026_zoom_in_928dae6f.png";

// ── Pain Points ──────────────────────────────────────────────
const painPoints = [
  { icon: TrendingDown, label: "Flat Revenue", desc: "Month-over-month stagnation with no clear cause identified." },
  { icon: UserX, label: "High Member Churn", desc: "Memberships canceling faster than you can replace them." },
  { icon: Minus, label: "Staff Doesn't Upsell", desc: "Pay station conversion rates below 25% — money left at the kiosk." },
  { icon: Settings, label: "Operational Inconsistency", desc: "Every shift runs differently. No standard. No accountability." },
  { icon: AlertCircle, label: "Chemical Waste", desc: "Cost-per-car creeping up while quality stays the same or drops." },
  { icon: Clock, label: "Throughput Bottlenecks", desc: "Cars per hour below capacity. Queues forming. Customers leaving." },
  { icon: BarChart3, label: "No KPI Visibility", desc: "You don't know your numbers until it's too late to act on them." },
  { icon: Users, label: "High Turnover", desc: "Training new staff every 60 days. Culture is broken." },
  { icon: DollarSign, label: "Pricing Left Behind", desc: "Competitors raised prices. You haven't. Margin is eroding." },
  { icon: RefreshCw, label: "Stalled Growth", desc: "Second location planned for 18 months. Still not open." },
];

// ── Framework Steps ───────────────────────────────────────────
const frameworkSteps = [
  {
    step: "01",
    title: "Diagnose",
    subtitle: "Site Performance Audit",
    desc: "We spend 30 days embedded in your operation. We review your KPIs, walk your site, shadow your staff, and audit your membership data. No guesswork. Pure data.",
    bullets: ["Revenue & conversion audit", "Membership churn analysis", "Throughput & chemical cost review", "Team performance assessment"],
    color: "from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)]",
  },
  {
    step: "02",
    title: "Stabilize",
    subtitle: "Turnaround Sprint",
    desc: "90 days of hands-on execution. We implement the fixes, train your team, and rebuild your operating playbook from the ground up. We don't hand you a PDF and leave.",
    bullets: ["Weekly on-site cadence", "Sales script implementation", "KPI dashboard setup", "Staff accountability systems"],
    color: "from-[oklch(68%_0.22_145)] to-[oklch(58%_0.2_145)]",
  },
  {
    step: "03",
    title: "Scale",
    subtitle: "Monthly Advisory",
    desc: "Once your site is performing, we help you grow. Multi-location expansion, new revenue streams, and ongoing performance coaching to keep you ahead of the market.",
    bullets: ["Multi-location playbook", "Revenue Recovery systems", "Membership Retention Strategy", "Growth roadmap & execution"],
    color: "from-[oklch(75%_0.15_60)] to-[oklch(65%_0.18_60)]",
  },
];

// ── Service Tiers ─────────────────────────────────────────────
const services = [
  {
    name: "Performance Diagnostic",
    duration: "30-Day Site Audit",
    price: "Starting at $2,500",
    desc: "A deep-dive Site Performance Audit of your location. We identify every revenue leak, operational gap, and missed conversion opportunity.",
    features: ["Full KPI audit", "Membership churn report", "Throughput analysis", "Competitor benchmarking", "Priority fix list"],
    cta: "Start Here",
    highlight: false,
  },
  {
    name: "Turnaround Sprint",
    duration: "90-Day Execution",
    price: "Starting at $7,500/mo",
    desc: "This is the fix. We embed in your operation, implement the playbook, and drive measurable Revenue Recovery within 90 days.",
    features: ["Everything in Diagnostic", "Weekly on-site visits", "Staff training & scripts", "KPI dashboard", "Direct operator access"],
    cta: "Book a Call",
    highlight: true,
  },
  {
    name: "Monthly Advisory",
    duration: "Ongoing Growth Coaching",
    price: "Starting at $1,500/mo",
    desc: "For operators who are stabilized and ready to scale. Ongoing Membership Retention Strategy, multi-location planning, and performance coaching.",
    features: ["Monthly strategy sessions", "Nova AI access", "Multi-location support", "Retention playbook updates", "Priority response"],
    cta: "Learn More",
    highlight: false,
  },
];

// ── Proof Metrics ─────────────────────────────────────────────
const metrics = [
  { value: "+38%", label: "Revenue Recovery", sub: "Average client result in 90 days", icon: TrendingUp },
  { value: "2.1x", label: "Conversion Lift", sub: "Pay station capture rate improvement", icon: Target },
  { value: "-45%", label: "Turnover Reduction", sub: "Staff retention after playbook implementation", icon: Users },
  { value: "+31%", label: "Membership Growth", sub: "Net new members in 60-day sprint", icon: Star },
  { value: "20+", label: "Years Experience", sub: "Boots-on-the-ground operator background", icon: Award },
  { value: "4.2x", label: "ROI Average", sub: "Return on consulting investment", icon: BarChart3 },
];

export default function Home() {
  return (
    <PublicLayout>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="relative min-h-screen flex items-center pt-16 overflow-hidden grid-bg"
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[oklch(78%_0.17_196/0.06)] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[oklch(68%_0.22_145/0.05)] rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10 py-20">
          <div className="max-w-4xl">
            <div className="mono-label mb-5 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[oklch(78%_0.17_196)] animate-pulse-cyan" aria-hidden="true" />
              Car Wash Operations Consulting · Southern California
            </div>

            <h1
              id="hero-heading"
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6"
            >
              Your Locations Are{" "}
              <span className="gradient-text">Leaving Money</span>{" "}
              on the Table.{" "}
              <span className="text-[oklch(78%_0.17_196)]">We Find It.</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/65 max-w-2xl leading-relaxed mb-8">
              20+ years of boots-on-the-ground operator experience. We don't just advise — we fix.
              Serving car wash operators across{" "}
              <strong className="text-white/85">Southern California</strong>,{" "}
              <strong className="text-white/85">Long Beach</strong>, and the{" "}
              <strong className="text-white/85">Inland Empire</strong>.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
                Request a Diagnostic Audit
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/approach" className="btn-outline text-base px-7 py-3.5">
                How We Fix Sites
              </Link>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-6 items-center">
              {[
                { icon: CheckCircle, text: "No corporate jargon" },
                { icon: CheckCircle, text: "Operator-led methodology" },
                { icon: CheckCircle, text: "Results in 30–90 days" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-white/55">
                  <Icon size={15} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40" aria-hidden="true">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-[oklch(78%_0.17_196)]" />
          <span className="mono-label text-[0.6rem]">scroll</span>
        </div>
      </section>

      {/* ── NOVA AI INTELLIGENCE ──────────────────────────────── */}
      <section
        aria-labelledby="nova-heading"
        className="py-24 bg-[oklch(17%_0.065_242)]"
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left: Content */}
            <div>
              <div className="mono-label mb-4">Proprietary AI Operations Coach</div>
              <h2
                id="nova-heading"
                className="text-4xl sm:text-5xl font-black text-white mb-5"
              >
                Meet{" "}
                <span className="gradient-text">Nova</span>
                <span className="text-white">.</span>
              </h2>
              <p className="text-white/65 text-lg leading-relaxed mb-6">
                Nova is Innovista's proprietary AI operations specialist. She monitors your
                conversion rates, membership churn, and team performance in real-time — and
                she doesn't sugarcoat what she finds.
              </p>
              <p className="text-white/65 leading-relaxed mb-8">
                Ask Nova about your Member Capture Rate at the kiosk. Your Chemical Cost-per-car.
                Your Throughput Bottlenecks. She speaks operator — not consultant.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  "Member Capture Rates",
                  "Chemical Cost-per-car",
                  "Throughput Bottlenecks",
                  "Membership Churn Signals",
                  "Conversion Diagnostics",
                  "Team Performance KPIs",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-[oklch(78%_0.17_196)] flex-shrink-0" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary">
                Talk to Nova
                <Cpu size={16} aria-hidden="true" />
              </Link>
            </div>

            {/* Right: Nova UI Preview */}
            <div className="relative">
              <div
                className="glass-card p-6 cyan-glow"
                role="img"
                aria-label="Nova AI chat interface preview showing real-time car wash KPI monitoring"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/8">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center">
                      <Cpu size={18} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[oklch(68%_0.22_145)] border-2 border-[oklch(17%_0.065_242)] animate-pulse-cyan" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Nova</p>
                    <p className="mono-label text-[0.6rem]">Operations Specialist · Online</p>
                  </div>
                  <div className="ml-auto flex gap-1.5" aria-hidden="true">
                    <div className="w-2 h-2 rounded-full bg-[oklch(58%_0.22_25)]" />
                    <div className="w-2 h-2 rounded-full bg-[oklch(75%_0.15_60)]" />
                    <div className="w-2 h-2 rounded-full bg-[oklch(68%_0.22_145)]" />
                  </div>
                </div>

                {/* Chat messages */}
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Cpu size={12} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
                    </div>
                    <div className="glass-card p-3 flex-1">
                      <p className="text-white/85 text-sm leading-relaxed">
                        Your member capture rate is sitting at 18%. Industry benchmark is 35–40%.
                        That gap is costing you roughly{" "}
                        <span className="text-[oklch(78%_0.17_196)] font-semibold">$12K/month</span>{" "}
                        in unrealized membership revenue.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="bg-[oklch(22%_0.07_242)] p-3 rounded-lg max-w-xs">
                      <p className="text-white/70 text-sm">What's causing the low capture rate?</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Cpu size={12} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
                    </div>
                    <div className="glass-card p-3 flex-1">
                      <p className="text-white/85 text-sm leading-relaxed">
                        Three things: weak kiosk script, no urgency offer, and staff not reinforcing
                        the pitch. What's your current conversion script at the pay station?
                      </p>
                    </div>
                  </div>
                </div>

                {/* Input */}
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 bg-[oklch(22%_0.07_242)] rounded-lg px-3 py-2.5 text-white/30 text-sm">
                    Ask Nova about your KPIs...
                  </div>
                  <button
                    className="w-9 h-9 rounded-lg bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0"
                    aria-label="Send message to Nova"
                  >
                    <ArrowRight size={14} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Floating KPI badge */}
              <div
                className="absolute -top-4 -right-4 glass-card px-3 py-2 flex items-center gap-2"
                aria-hidden="true"
              >
                <Activity size={14} className="text-[oklch(68%_0.22_145)]" />
                <span className="text-white/80 text-xs font-mono">Live KPI Monitor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEMS WE SOLVE ─────────────────────────────────── */}
      <section
        aria-labelledby="problems-heading"
        className="py-24 relative overflow-hidden"
      >
        <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10">
          <div className="text-center mb-14">
            <div className="mono-label mb-4">Revenue Leaks We Identify</div>
            <h2
              id="problems-heading"
              className="text-4xl sm:text-5xl font-black text-white mb-4"
            >
              We've Seen Every{" "}
              <span className="gradient-text">Problem</span>{" "}
              in the Book.
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              These aren't hypothetical. They're the exact issues we find in 9 out of 10
              car wash operations we audit across Southern California.
            </p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
            role="list"
            aria-label="Common car wash operation problems"
          >
            {painPoints.map(({ icon: Icon, label, desc }) => (
              <article
                key={label}
                className="glass-card p-5 group hover:border-[oklch(78%_0.17_196/0.3)] transition-all duration-300"
                role="listitem"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="warning-badge" aria-label="Problem identified">⚠ ISSUE</span>
                </div>
                <div className="w-9 h-9 rounded-lg bg-[oklch(58%_0.22_25/0.15)] border border-[oklch(58%_0.22_25/0.3)] flex items-center justify-center mb-3">
                  <Icon size={18} className="text-[oklch(72%_0.18_25)]" aria-hidden="true" />
                </div>
                <h3 className="text-white font-bold text-sm mb-1.5">{label}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/car-wash-performance" className="btn-outline">
              See How We Fix These
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FRAMEWORK: DIAGNOSE → STABILIZE → SCALE ──────────── */}
      <section
        aria-labelledby="framework-heading"
        className="py-24 bg-[oklch(17%_0.065_242)]"
      >
        <div className="container">
          <div className="text-center mb-14">
            <div className="mono-label mb-4">The Innovista Framework</div>
            <h2
              id="framework-heading"
              className="text-4xl sm:text-5xl font-black text-white mb-4"
            >
              Three Steps.{" "}
              <span className="gradient-text">Real Results.</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Every engagement follows the same proven methodology. No shortcuts. No fluff.
              Just a systematic approach to Multi-location Business Turnaround.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6" role="list" aria-label="Innovista three-step framework">
            {frameworkSteps.map(({ step, title, subtitle, desc, bullets, color }) => (
              <article
                key={step}
                className="glass-card p-7 relative overflow-hidden group hover:border-white/15 transition-all duration-300"
                role="listitem"
              >
                {/* Step number background */}
                <div
                  className="absolute top-4 right-4 text-7xl font-black opacity-5 select-none"
                  aria-hidden="true"
                >
                  {step}
                </div>

                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${color} mb-5`} aria-hidden="true">
                  <span className="text-[oklch(13%_0.055_242)] font-black text-lg">{step.replace("0", "")}</span>
                </div>

                <div className="mono-label mb-2">{subtitle}</div>
                <h3 className="text-2xl font-black text-white mb-3">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-5">{desc}</p>

                <ul className="space-y-2" role="list">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-white/70">
                      <CheckCircle size={14} className="text-[oklch(78%_0.17_196)] flex-shrink-0" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/approach" className="btn-primary">
              See the Full 90-Day Playbook
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────── */}
      <section
        aria-labelledby="services-heading"
        className="py-24 relative overflow-hidden"
      >
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10">
          <div className="text-center mb-14">
            <div className="mono-label mb-4">Advisory Packages</div>
            <h2
              id="services-heading"
              className="text-4xl sm:text-5xl font-black text-white mb-4"
            >
              Pick Your{" "}
              <span className="gradient-text">Engagement</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Every operator's situation is different. We have three engagement models
              designed to meet you where you are and get you where you need to be.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6" role="list" aria-label="Innovista advisory service packages">
            {services.map((svc) => (
              <article
                key={svc.name}
                className={`relative rounded-xl p-7 flex flex-col transition-all duration-300 ${
                  svc.highlight
                    ? "bg-gradient-to-b from-[oklch(78%_0.17_196/0.12)] to-[oklch(78%_0.17_196/0.04)] border-2 border-[oklch(78%_0.17_196/0.4)] cyan-glow"
                    : "glass-card hover:border-white/15"
                }`}
                role="listitem"
                aria-label={`${svc.name} — ${svc.duration}`}
              >
                {svc.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] text-[oklch(13%_0.055_242)] text-xs font-bold px-4 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="mb-5">
                  <div className="mono-label mb-2">{svc.duration}</div>
                  <h3 className="text-xl font-black text-white mb-2">{svc.name}</h3>
                  <p className="text-[oklch(78%_0.17_196)] font-bold text-lg mb-3">{svc.price}</p>
                  <p className="text-white/60 text-sm leading-relaxed">{svc.desc}</p>
                </div>

                <ul className="space-y-2.5 mb-7 flex-1" role="list">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                      <CheckCircle size={14} className="text-[oklch(78%_0.17_196)] flex-shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={svc.highlight ? "btn-primary justify-center" : "btn-outline justify-center"}
                >
                  {svc.cta}
                </Link>
              </article>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/services" className="text-[oklch(78%_0.17_196)] text-sm hover:underline flex items-center gap-1 justify-center">
              View full service details
              <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROOF OF IMPACT ───────────────────────────────────── */}
      <section
        aria-labelledby="proof-heading"
        className="py-24 bg-[oklch(17%_0.065_242)]"
      >
        <div className="container">
          <div className="text-center mb-14">
            <div className="mono-label mb-4">Documented Results</div>
            <h2
              id="proof-heading"
              className="text-4xl sm:text-5xl font-black text-white mb-4"
            >
              Numbers Don't{" "}
              <span className="gradient-text">Lie.</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              These are real results from real car wash operators who went through the
              Innovista framework. Revenue Recovery is not a promise — it's a process.
            </p>
          </div>

          <div
            className="grid grid-cols-2 lg:grid-cols-3 gap-5"
            role="list"
            aria-label="Proof of impact metrics"
          >
            {metrics.map(({ value, label, sub, icon: Icon }) => (
              <div
                key={label}
                className="metric-card p-6 text-center group hover:border-[oklch(78%_0.17_196/0.35)] transition-all duration-300"
                role="listitem"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[oklch(78%_0.17_196/0.12)] flex items-center justify-center">
                    <Icon size={20} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
                  </div>
                </div>
                <div className="text-4xl font-black gradient-text mb-1" aria-label={`${value} ${label}`}>
                  {value}
                </div>
                <div className="text-white font-bold text-sm mb-1">{label}</div>
                <div className="text-white/45 text-xs">{sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 glass-card p-8 text-center">
            <blockquote className="text-white/80 text-lg italic leading-relaxed mb-4 max-w-3xl mx-auto">
              "Innovista came in when we were bleeding members and couldn't figure out why.
              Within 60 days we had a 31% increase in active memberships and our capture rate
              went from 19% to 38%. The ROI was immediate."
            </blockquote>
            <cite className="not-italic">
              <p className="text-[oklch(78%_0.17_196)] font-bold text-sm">Multi-Location Car Wash Operator</p>
              <p className="text-white/40 text-xs">Southern California · 3 Locations</p>
            </cite>
          </div>

          <div className="text-center mt-10">
            <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
              Get Your Revenue Recovery Plan
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
