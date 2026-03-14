import { Link } from "wouter";
import { ArrowRight, CheckCircle, Clock, Calendar, BarChart3, Users, Target, Zap } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const phases = [
  {
    phase: "Phase 1",
    title: "Diagnose",
    duration: "Days 1–30",
    color: "from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)]",
    weeks: [
      {
        week: "Week 1",
        title: "Site Immersion & Data Pull",
        tasks: [
          "On-site visit: walk the property, observe operations during peak and off-peak hours",
          "Pull 90 days of POS data, membership data, and chemical cost reports",
          "Interview management and front-line staff separately",
          "Establish baseline KPIs: CPH, capture rate, churn rate, cost-per-car",
        ],
      },
      {
        week: "Week 2",
        title: "Deep Data Analysis",
        tasks: [
          "Cohort analysis of membership cancellations — identify the drop-off timeline",
          "Conversion funnel audit: how many cars become members at each price point",
          "Throughput timing study: time every stage of the wash process",
          "Competitor benchmarking: pricing, positioning, membership offers",
        ],
      },
      {
        week: "Week 3",
        title: "Staff & Systems Assessment",
        tasks: [
          "Mystery shop the site as a customer — full experience audit",
          "Review training materials, scripts, and onboarding documentation",
          "Assess equipment maintenance logs and downtime history",
          "Evaluate management reporting and accountability systems",
        ],
      },
      {
        week: "Week 4",
        title: "Findings & Priority Fix List",
        tasks: [
          "Compile full audit report with revenue impact estimates for each issue",
          "Present findings to ownership: no sugarcoating, just data",
          "Prioritize fixes by revenue impact and implementation speed",
          "Build the 90-day execution roadmap",
        ],
      },
    ],
  },
  {
    phase: "Phase 2",
    title: "Stabilize",
    duration: "Days 31–90",
    color: "from-[oklch(68%_0.22_145)] to-[oklch(58%_0.2_145)]",
    weeks: [
      {
        week: "Week 5–6",
        title: "Quick Wins: Conversion & Capture Rate",
        tasks: [
          "Rebuild the pay station script — implement and train staff within 48 hours",
          "Launch urgency offer at the kiosk: time-limited membership promotion",
          "Reposition greeter and loader for maximum throughput efficiency",
          "Set up daily conversion tracking and reporting",
        ],
      },
      {
        week: "Week 7–8",
        title: "Membership Retention Systems",
        tasks: [
          "Implement automated member communication cadence (30/60/90 day check-ins)",
          "Build cancellation prevention script and train staff on objection handling",
          "Launch member loyalty tier structure if not already in place",
          "Set up churn early-warning system: flag members who haven't washed in 14+ days",
        ],
      },
      {
        week: "Week 9–10",
        title: "Operational Standards & Accountability",
        tasks: [
          "Document and implement standard operating procedures for every role",
          "Build the daily operations checklist — opening, midday, and closing",
          "Implement shift manager accountability reporting",
          "Chemical audit: optimize dilution ratios and application rates",
        ],
      },
      {
        week: "Week 11–12",
        title: "KPI Dashboard & Management Systems",
        tasks: [
          "Set up real-time KPI dashboard accessible to ownership and management",
          "Implement weekly performance review cadence with management team",
          "Build staff incentive structure tied to KPI performance",
          "30-day results review: measure against baseline, adjust where needed",
        ],
      },
    ],
  },
  {
    phase: "Phase 3",
    title: "Scale",
    duration: "Day 91+",
    color: "from-[oklch(75%_0.15_60)] to-[oklch(65%_0.18_60)]",
    weeks: [
      {
        week: "Month 4",
        title: "Revenue Optimization",
        tasks: [
          "Pricing strategy review: are you leaving margin on the table?",
          "Premium package development: Graphene, ceramic, or detailing add-ons",
          "Corporate account development: fleet and commercial wash programs",
          "Referral program design and launch",
        ],
      },
      {
        week: "Month 5",
        title: "Multi-Location Preparation",
        tasks: [
          "Document the operating playbook for replication",
          "Build the hiring and training system for location #2",
          "Financial modeling for expansion: unit economics, break-even analysis",
          "Site selection criteria and market analysis framework",
        ],
      },
      {
        week: "Month 6+",
        title: "Ongoing Advisory & Growth",
        tasks: [
          "Monthly strategy sessions with ownership",
          "Quarterly site performance reviews",
          "Nova AI access for real-time KPI monitoring",
          "Priority support for operational issues as they arise",
        ],
      },
    ],
  },
];

const principles = [
  { icon: Target, title: "Data First", desc: "Every decision is backed by your actual numbers. We don't guess." },
  { icon: Users, title: "Operator-Led", desc: "We've run these businesses. We know what works in the real world." },
  { icon: Zap, title: "Speed to Impact", desc: "Quick wins in week one. Measurable results by day 30." },
  { icon: BarChart3, title: "Accountability", desc: "Weekly check-ins. No hiding from the numbers." },
];

export default function Approach() {
  return (
    <PublicLayout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="approach-hero-heading"
        className="relative pt-32 pb-20 overflow-hidden grid-bg"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 right-1/3 w-80 h-80 bg-[oklch(78%_0.17_196/0.06)] rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10 max-w-3xl">
          <div className="mono-label mb-4">The Innovista Methodology</div>
          <h1
            id="approach-hero-heading"
            className="text-5xl sm:text-6xl font-black text-white mb-5"
          >
            How We Fix a Site in{" "}
            <span className="gradient-text">90 Days</span>
          </h1>
          <p className="text-white/65 text-lg leading-relaxed mb-8">
            No mystery. No black box. Here's exactly what we do, week by week, from the moment
            we start your Site Performance Audit to the moment your location is performing at
            its ceiling. This is the Multi-location Business Turnaround playbook.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Start the Process
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn-outline">
              View Engagement Tiers
            </Link>
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES ───────────────────────────────────────── */}
      <section aria-labelledby="principles-heading" className="py-16 bg-[oklch(17%_0.065_242)]">
        <div className="container">
          <h2 id="principles-heading" className="sr-only">Our Operating Principles</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" role="list">
            {principles.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card p-5 flex items-start gap-4" role="listitem">
                <div className="w-9 h-9 rounded-lg bg-[oklch(78%_0.17_196/0.12)] border border-[oklch(78%_0.17_196/0.25)] flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
                  <p className="text-white/55 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 90-DAY CADENCE ───────────────────────────────────── */}
      <section aria-labelledby="cadence-heading" className="py-24">
        <div className="container">
          <div className="text-center mb-14">
            <div className="mono-label mb-3">Week-by-Week Breakdown</div>
            <h2
              id="cadence-heading"
              className="text-3xl sm:text-4xl font-black text-white mb-4"
            >
              The 90-Day Execution Playbook
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Every week has a specific objective. Every objective has measurable outputs.
              This is what separates a real turnaround from a consulting engagement that
              produces a report and disappears.
            </p>
          </div>

          <div className="space-y-16">
            {phases.map(({ phase, title, duration, color, weeks }) => (
              <div key={phase}>
                {/* Phase header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`px-4 py-2 rounded-lg bg-gradient-to-r ${color} text-[oklch(13%_0.055_242)] font-black text-sm`}>
                    {phase}: {title}
                  </div>
                  <div className="flex items-center gap-2 text-white/50 text-sm">
                    <Clock size={14} aria-hidden="true" />
                    {duration}
                  </div>
                  <div className="flex-1 h-px bg-white/8" aria-hidden="true" />
                </div>

                {/* Weeks grid */}
                <div className="grid sm:grid-cols-2 gap-5">
                  {weeks.map(({ week, title: weekTitle, tasks }) => (
                    <article
                      key={week}
                      className="glass-card p-6"
                      aria-labelledby={`week-${week.replace(/\s/g, "-").toLowerCase()}`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`} aria-hidden="true">
                          <Calendar size={14} className="text-[oklch(13%_0.055_242)]" />
                        </div>
                        <div>
                          <div className="mono-label text-[0.6rem]">{week}</div>
                          <h3
                            id={`week-${week.replace(/\s/g, "-").toLowerCase()}`}
                            className="text-white font-bold text-sm"
                          >
                            {weekTitle}
                          </h3>
                        </div>
                      </div>
                      <ul className="space-y-2" role="list">
                        {tasks.map((task) => (
                          <li key={task} className="flex items-start gap-2 text-xs text-white/60 leading-relaxed">
                            <CheckCircle size={12} className="text-[oklch(78%_0.17_196)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section aria-labelledby="approach-cta-heading" className="py-20 bg-[oklch(17%_0.065_242)]">
        <div className="container text-center">
          <h2
            id="approach-cta-heading"
            className="text-4xl font-black text-white mb-5"
          >
            Ready to Start{" "}
            <span className="gradient-text">Week One?</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            The first step is a 30-minute discovery call. We'll tell you exactly what we'd
            look at in your operation and what we expect to find. No commitment required.
          </p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Book Your Discovery Call
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
