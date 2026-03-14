import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight, CheckCircle, TrendingUp, Users, Zap, BarChart3,
  ChevronRight, Activity, Droplets, Clock, Target, AlertTriangle,
  Shield, DollarSign, Settings
} from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const valueTopics = [
  {
    id: "membership-churn",
    question: "How to Reduce Membership Churn in a Car Wash",
    answer: `Membership churn is the single biggest silent killer in the car wash industry. Most operators don't realize they have a churn problem until they're 90 days into a downward spiral. By then, the damage is compounded.

The root causes are almost always the same: poor onboarding experience, inconsistent wash quality, and zero proactive retention communication. Members don't cancel because your price went up — they cancel because they forgot why they joined.

The Innovista Membership Retention Strategy starts with a churn audit. We analyze your cancellation data by cohort, identify the drop-off points, and build a 30-60-90 day retention cadence that keeps members engaged. We implement automated check-ins, quality consistency standards, and staff accountability systems that make your membership feel like a premium product — not a commodity.

Operators who implement our Membership Retention Strategy see an average of 31% net membership growth within 60 days. Not through acquisition alone — through stopping the bleed first.`,
    icon: Users,
    stat: "-45% Churn",
    statSub: "Average after 60-day retention sprint",
    bullets: [
      "Cohort-based churn analysis",
      "30-60-90 day retention cadence",
      "Automated member communication",
      "Quality consistency standards",
      "Staff accountability systems",
      "Cancellation prevention scripts",
    ],
  },
  {
    id: "throughput-optimization",
    question: "Optimizing Car Wash Throughput: Cars Per Hour",
    answer: `Throughput is the heartbeat of your operation. Every car that doesn't make it through your tunnel is revenue you'll never recover. Most operators are running at 60–70% of their actual capacity without knowing it.

Throughput bottlenecks come from three places: equipment inefficiency, staffing gaps, and process failures. A car that takes 45 seconds longer to load because your greeter isn't positioned correctly costs you 8–10 cars per hour at peak time. At $20 average ticket, that's $160–$200 per hour in lost revenue. Every hour. Every day.

Our Site Performance Audit includes a full throughput analysis. We time every stage of your operation, identify the exact bottleneck points, and implement process changes that can increase your cars-per-hour by 20–35% without any capital investment. We've helped operators go from 45 CPH to 62 CPH in 30 days through process changes alone.

The Simoniz Carbonite Graphene migration is also a throughput play — faster application times and longer intervals between retreatments mean more cars through the tunnel with better margin per car.`,
    icon: Zap,
    stat: "+28% CPH",
    statSub: "Average throughput improvement",
    bullets: [
      "Full throughput timing analysis",
      "Bottleneck identification",
      "Greeter & loader positioning",
      "Equipment efficiency audit",
      "Simoniz Carbonite Graphene integration",
      "Peak-hour staffing optimization",
    ],
  },
  {
    id: "capture-rate",
    question: "Improving Member Capture Rate at the Pay Station",
    answer: `Your pay station is the most valuable 90 seconds in your entire operation. Most operators are converting at 15–22%. The industry benchmark for high-performing sites is 35–42%. That gap is the difference between a struggling site and a thriving one.

Member Capture Rate is determined by three factors: the quality of your kiosk script, the urgency of your offer, and whether your staff reinforces the pitch. Most operators have one of these. Almost none have all three working together.

We've rebuilt pay station scripts for operators across Southern California and the Inland Empire. The formula is simple: lead with the value proposition, create urgency with a time-limited offer, and make the membership feel like the obvious choice — not an upsell.

Our Car Wash Operations Consulting includes a full conversion audit. We mystery shop your site, review your kiosk flow, and implement a tested script that our clients have used to go from 19% to 38% capture rate in under 60 days.`,
    icon: Target,
    stat: "2.1x",
    statSub: "Conversion lift at pay station",
    bullets: [
      "Mystery shop & kiosk audit",
      "Pay station script rebuild",
      "Urgency offer framework",
      "Staff reinforcement training",
      "A/B testing for messaging",
      "Conversion tracking setup",
    ],
  },
  {
    id: "chemical-cost",
    question: "Reducing Chemical Cost-Per-Car Without Sacrificing Quality",
    answer: `Chemical cost is one of the most controllable variables in your P&L — and one of the most ignored. Operators often accept chemical costs as fixed when they're anything but. We've seen sites running at $1.85 cost-per-car when the same quality output is achievable at $1.10–$1.25.

The Simoniz Carbonite Graphene system is a game-changer for operators who are serious about vehicle surface preservation and margin improvement. Graphene chemistry provides superior protection, longer-lasting results, and — critically — lower application volume requirements than traditional ceramic systems. That means better results at lower cost-per-car.

Our Site Performance Audit includes a full chemical audit: product mix, application rates, dilution ratios, and equipment calibration. We've helped operators reduce chemical cost-per-car by 25–35% while simultaneously improving wash quality scores.

The key is systematic measurement. If you're not tracking cost-per-car by product line, by shift, and by wash package — you're flying blind. We set up the tracking systems and the accountability structures to keep costs in line permanently.`,
    icon: Droplets,
    stat: "-30%",
    statSub: "Chemical cost reduction average",
    bullets: [
      "Full chemical audit",
      "Simoniz Carbonite Graphene migration",
      "Dilution ratio optimization",
      "Equipment calibration check",
      "Per-shift cost tracking",
      "Vendor renegotiation support",
    ],
  },
];

const auditItems = [
  { label: "Revenue & Conversion Analysis", desc: "Every dollar in, every dollar missed" },
  { label: "Membership Churn Deep-Dive", desc: "Cohort analysis, cancellation triggers" },
  { label: "Throughput Timing Study", desc: "Cars per hour, bottleneck mapping" },
  { label: "Chemical Cost-Per-Car Audit", desc: "Product mix, dilution, waste" },
  { label: "Staff Performance Review", desc: "Upsell rates, script adherence" },
  { label: "Competitor Benchmarking", desc: "Pricing, positioning, market share" },
  { label: "Equipment Efficiency Check", desc: "Downtime, maintenance gaps" },
  { label: "KPI Dashboard Setup", desc: "Real-time visibility from day one" },
];

export default function CarWashPerformance() {
  return (
    <PublicLayout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="cwp-hero-heading"
        className="relative pt-32 pb-20 overflow-hidden grid-bg"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[oklch(78%_0.17_196/0.06)] rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="mono-label mb-4 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[oklch(78%_0.17_196)] animate-pulse-cyan" aria-hidden="true" />
              Car Wash Operations Consulting · Southern California
            </div>
            <h1
              id="cwp-hero-heading"
              className="text-5xl sm:text-6xl font-black text-white mb-5"
            >
              Car Wash{" "}
              <span className="gradient-text">Performance</span>{" "}
              &amp; Operations Consulting
            </h1>
            <p className="text-white/65 text-lg leading-relaxed mb-8 max-w-2xl">
              Specialized consulting for car wash operators who are serious about Revenue Recovery,
              Membership Retention Strategy, and building a site that performs at its ceiling —
              not its floor. Serving Long Beach, the Inland Empire, and all of Southern California.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Request a Site Performance Audit
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/approach" className="btn-outline">
                Our 90-Day Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── AUDIT OVERVIEW ───────────────────────────────────── */}
      <section
        aria-labelledby="audit-heading"
        className="py-20 bg-[oklch(17%_0.065_242)]"
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="mono-label mb-3">What We Cover</div>
              <h2
                id="audit-heading"
                className="text-3xl sm:text-4xl font-black text-white mb-5"
              >
                The Site Performance Audit: No Stone Unturned
              </h2>
              <p className="text-white/65 leading-relaxed mb-6">
                Our 30-day Site Performance Audit is the starting point for every engagement.
                We don't guess. We don't assume. We go deep into your data, walk your site,
                and come back with a prioritized fix list ranked by revenue impact.
              </p>
              <p className="text-white/65 leading-relaxed mb-8">
                Car wash operators in Long Beach and the Inland Empire have used this audit
                to identify an average of <strong className="text-white">$8,000–$22,000</strong> in
                monthly revenue leaks they didn't know existed.
              </p>
              <Link href="/contact" className="btn-primary">
                Book Your Audit
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div>
              <ul className="space-y-3" role="list" aria-label="Site Performance Audit components">
                {auditItems.map(({ label, desc }) => (
                  <li key={label} className="glass-card p-4 flex items-start gap-4">
                    <CheckCircle size={18} className="text-[oklch(78%_0.17_196)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-white font-semibold text-sm">{label}</p>
                      <p className="text-white/50 text-xs mt-0.5">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── LONG-FORM VALUE SECTIONS ─────────────────────────── */}
      <section
        aria-labelledby="value-sections-heading"
        className="py-24"
      >
        <div className="container">
          <div className="text-center mb-14">
            <div className="mono-label mb-3">Operator Knowledge Base</div>
            <h2
              id="value-sections-heading"
              className="text-3xl sm:text-4xl font-black text-white mb-4"
            >
              The Answers Car Wash Owners{" "}
              <span className="gradient-text">Actually Need</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              No fluff. No generic advice. These are the exact strategies we implement
              with our clients across Southern California.
            </p>
          </div>

          <div className="space-y-16">
            {valueTopics.map(({ id, question, answer, icon: Icon, stat, statSub, bullets }) => (
              <article
                key={id}
                id={id}
                className="scroll-mt-24"
                aria-labelledby={`${id}-heading`}
              >
                <div className="grid lg:grid-cols-3 gap-10 items-start">
                  {/* Main content */}
                  <div className="lg:col-span-2">
                    <div className="value-section">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-lg bg-[oklch(78%_0.17_196/0.12)] border border-[oklch(78%_0.17_196/0.25)] flex items-center justify-center">
                          <Icon size={18} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
                        </div>
                        <div className="mono-label">Car Wash Operations Consulting</div>
                      </div>
                      <h3
                        id={`${id}-heading`}
                        className="text-2xl sm:text-3xl font-black text-white mb-5"
                      >
                        {question}
                      </h3>
                      {answer.split("\n\n").map((paragraph, i) => (
                        <p key={i} className="text-white/65 leading-relaxed mb-4 text-base">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-4">
                    {/* Stat card */}
                    <div className="metric-card p-5 text-center">
                      <div className="text-4xl font-black gradient-text mb-1">{stat}</div>
                      <div className="text-white/50 text-xs">{statSub}</div>
                    </div>

                    {/* What we do */}
                    <div className="glass-card p-5">
                      <h4 className="text-white font-bold text-sm mb-3">What We Implement</h4>
                      <ul className="space-y-2" role="list">
                        {bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-white/65">
                            <CheckCircle size={12} className="text-[oklch(78%_0.17_196)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href="/contact" className="btn-primary w-full justify-center text-sm">
                      Fix This in My Operation
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIMONIZ GRAPHENE SECTION ─────────────────────────── */}
      <section
        aria-labelledby="graphene-heading"
        className="py-20 bg-[oklch(17%_0.065_242)]"
      >
        <div className="container">
          <div className="glass-card p-8 lg:p-12 border-[oklch(78%_0.17_196/0.2)]">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="mono-label mb-3">Vehicle Surface Preservation</div>
                <h2
                  id="graphene-heading"
                  className="text-3xl font-black text-white mb-4"
                >
                  Simoniz Carbonite Graphene Migration: The Competitive Edge
                </h2>
                <p className="text-white/65 leading-relaxed mb-4">
                  The car wash operators who are winning the membership game in Southern California
                  are offering Graphene protection as a premium tier. Simoniz Carbonite Graphene
                  delivers superior hydrophobic performance, longer-lasting protection, and a
                  visible result that justifies premium pricing.
                </p>
                <p className="text-white/65 leading-relaxed mb-6">
                  We manage the full migration: product selection, equipment calibration, staff
                  training, and the marketing messaging that makes the upgrade sell itself at the
                  kiosk. Operators who have made this transition report a 15–22% increase in
                  premium package attachment rates.
                </p>
                <Link href="/contact" className="btn-primary">
                  Discuss Graphene Migration
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Hydrophobic Performance", value: "Superior" },
                  { label: "Protection Duration", value: "3–4 Months" },
                  { label: "Premium Attachment Lift", value: "+18% Avg" },
                  { label: "Cost-Per-Car Impact", value: "Neutral–Positive" },
                ].map(({ label, value }) => (
                  <div key={label} className="metric-card p-4 text-center">
                    <div className="text-[oklch(78%_0.17_196)] font-black text-lg mb-1">{value}</div>
                    <div className="text-white/50 text-xs">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section aria-labelledby="cwp-cta-heading" className="py-20">
        <div className="container text-center">
          <div className="mono-label mb-4">Ready to stop the bleed?</div>
          <h2
            id="cwp-cta-heading"
            className="text-4xl font-black text-white mb-5"
          >
            Your Site Performance Audit Starts Here
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            We work with car wash operators across Southern California, Long Beach, and the
            Inland Empire. If your site isn't performing at its ceiling, we need to talk.
          </p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Request Your Audit
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
