import { Link } from "wouter";
import { ArrowRight, CheckCircle, Clock, DollarSign, BarChart3, Users, Target, Zap } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const services = [
  {
    id: "performance-diagnostic",
    name: "Performance Diagnostic",
    subtitle: "30-Day Site Performance Audit",
    price: "Starting at $2,500",
    duration: "30 Days",
    ideal: "Operators who know something is wrong but can't pinpoint it",
    description: "A comprehensive Site Performance Audit of your car wash or location-based service business. We go deep into your data, walk your site, and come back with a prioritized list of revenue leaks ranked by impact. This is the starting point for every Innovista engagement.",
    deliverables: [
      "Full KPI baseline report (CPH, capture rate, churn, cost-per-car)",
      "Membership churn cohort analysis",
      "Throughput timing study with bottleneck map",
      "Pay station conversion audit",
      "Chemical cost-per-car breakdown",
      "Competitor benchmarking report",
      "Staff performance assessment",
      "Priority fix list ranked by revenue impact",
      "90-day execution roadmap",
    ],
    outcomes: [
      "Know exactly where your revenue is leaking",
      "Prioritized action plan ready for immediate execution",
      "Baseline KPIs established for tracking improvement",
    ],
    highlight: false,
    schema: {
      "@type": "Service",
      "name": "Performance Diagnostic — 30-Day Site Performance Audit",
      "description": "A comprehensive 30-day Site Performance Audit for car wash and location-based service businesses. Identifies revenue leaks, operational gaps, and missed conversion opportunities.",
      "provider": { "@type": "Organization", "name": "Innovista Solutions" },
      "areaServed": ["Southern California", "Long Beach", "Inland Empire"],
      "serviceType": "Car Wash Operations Consulting",
    },
  },
  {
    id: "turnaround-sprint",
    name: "Turnaround Sprint",
    subtitle: "90-Day Execution Engagement",
    price: "Starting at $7,500/mo",
    duration: "90 Days",
    ideal: "Operators ready to fix the problems and drive measurable Revenue Recovery",
    description: "This is the full fix. We embed in your operation, implement the playbook, train your team, and drive measurable Revenue Recovery within 90 days. Not a report. Not a recommendation. Actual execution with your team, in your business, on your timeline.",
    deliverables: [
      "Everything in the Performance Diagnostic",
      "Weekly on-site visits (minimum 2x/month)",
      "Pay station script rebuild and staff training",
      "Membership Retention Strategy implementation",
      "KPI dashboard setup and management training",
      "Standard operating procedures documentation",
      "Staff accountability system implementation",
      "Chemical cost optimization",
      "30-day and 60-day results reviews",
      "Direct operator access (text/call) throughout engagement",
    ],
    outcomes: [
      "Average +38% Revenue Recovery within 90 days",
      "Membership churn reduced by 40–50%",
      "Pay station capture rate improvement of 2x+",
    ],
    highlight: true,
    schema: {
      "@type": "Service",
      "name": "Turnaround Sprint — 90-Day Execution Engagement",
      "description": "A 90-day hands-on execution engagement for car wash operators. Implements the full Innovista playbook including pay station scripts, membership retention systems, and KPI dashboards.",
      "provider": { "@type": "Organization", "name": "Innovista Solutions" },
      "areaServed": ["Southern California", "Long Beach", "Inland Empire"],
      "serviceType": "Multi-location Business Turnaround",
    },
  },
  {
    id: "monthly-advisory",
    name: "Monthly Advisory",
    subtitle: "Ongoing Growth Coaching",
    price: "Starting at $1,500/mo",
    duration: "Ongoing",
    ideal: "Stabilized operators ready to scale to multiple locations",
    description: "For operators who have completed a Turnaround Sprint or who are already performing well and want to stay ahead of the market. Monthly strategy sessions, ongoing Membership Retention Strategy refinement, multi-location planning, and access to Nova AI for real-time performance monitoring.",
    deliverables: [
      "Monthly strategy session (2–3 hours)",
      "Quarterly on-site performance review",
      "Nova AI access for real-time KPI monitoring",
      "Membership Retention Strategy updates",
      "Multi-location expansion planning support",
      "Pricing strategy reviews",
      "New revenue stream identification",
      "Priority response for operational issues",
      "Annual performance benchmark report",
    ],
    outcomes: [
      "Sustained performance above baseline",
      "Multi-location expansion roadmap",
      "Ongoing competitive positioning",
    ],
    highlight: false,
    schema: {
      "@type": "Service",
      "name": "Monthly Advisory — Ongoing Growth Coaching",
      "description": "Ongoing monthly advisory for car wash and location-based service operators. Includes strategy sessions, Nova AI access, and multi-location expansion planning.",
      "provider": { "@type": "Organization", "name": "Innovista Solutions" },
      "areaServed": ["Southern California", "Long Beach", "Inland Empire"],
      "serviceType": "Membership Retention Strategy",
    },
  },
];

const comparisonRows = [
  { feature: "Site Performance Audit", diagnostic: true, sprint: true, advisory: false },
  { feature: "KPI Baseline Report", diagnostic: true, sprint: true, advisory: true },
  { feature: "Weekly On-Site Visits", diagnostic: false, sprint: true, advisory: false },
  { feature: "Pay Station Script", diagnostic: false, sprint: true, advisory: false },
  { feature: "Staff Training", diagnostic: false, sprint: true, advisory: false },
  { feature: "Membership Retention System", diagnostic: false, sprint: true, advisory: true },
  { feature: "KPI Dashboard Setup", diagnostic: false, sprint: true, advisory: true },
  { feature: "Nova AI Access", diagnostic: false, sprint: false, advisory: true },
  { feature: "Multi-Location Planning", diagnostic: false, sprint: false, advisory: true },
  { feature: "Monthly Strategy Sessions", diagnostic: false, sprint: false, advisory: true },
];

export default function Services() {
  return (
    <PublicLayout>
      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": services.map((s) => s.schema),
          }),
        }}
      />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="services-hero-heading"
        className="relative pt-32 pb-20 overflow-hidden grid-bg"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-[oklch(78%_0.17_196/0.06)] rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <div className="mono-label mb-4">Advisory Packages</div>
          <h1
            id="services-hero-heading"
            className="text-5xl sm:text-6xl font-black text-white mb-5"
          >
            Car Wash Operations Consulting{" "}
            <span className="gradient-text">Packages</span>
          </h1>
          <p className="text-white/65 text-lg leading-relaxed mb-8">
            Three engagement models designed for where you are right now. Whether you need
            a Site Performance Audit, a full Turnaround Sprint, or ongoing advisory to scale —
            we have a structure that fits.
          </p>
        </div>
      </section>

      {/* ── SERVICE CARDS ────────────────────────────────────── */}
      <section aria-labelledby="service-cards-heading" className="py-20">
        <div className="container">
          <h2 id="service-cards-heading" className="sr-only">Service Packages</h2>
          <div className="grid lg:grid-cols-3 gap-6" role="list" aria-label="Advisory service packages">
            {services.map((svc) => (
              <article
                key={svc.id}
                id={svc.id}
                className={`relative rounded-xl p-7 flex flex-col scroll-mt-24 ${
                  svc.highlight
                    ? "bg-gradient-to-b from-[oklch(78%_0.17_196/0.12)] to-[oklch(78%_0.17_196/0.03)] border-2 border-[oklch(78%_0.17_196/0.4)] cyan-glow"
                    : "glass-card"
                }`}
                role="listitem"
                aria-label={`${svc.name} — ${svc.subtitle}`}
              >
                {svc.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] text-[oklch(13%_0.055_242)] text-xs font-bold px-4 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div className="mono-label mb-2">{svc.subtitle}</div>
                  <h3 className="text-2xl font-black text-white mb-2">{svc.name}</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[oklch(78%_0.17_196)] font-bold text-lg">{svc.price}</span>
                    <span className="text-white/40 text-sm">· {svc.duration}</span>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mb-3">{svc.description}</p>
                  <div className="glass-card px-3 py-2 inline-flex items-center gap-2">
                    <Target size={12} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
                    <span className="text-white/60 text-xs">Ideal for: {svc.ideal}</span>
                  </div>
                </div>

                <div className="mb-6 flex-1">
                  <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Deliverables</h4>
                  <ul className="space-y-2" role="list">
                    {svc.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-white/65">
                        <CheckCircle size={12} className="text-[oklch(78%_0.17_196)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">Expected Outcomes</h4>
                  <ul className="space-y-2" role="list">
                    {svc.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2 text-xs text-[oklch(78%_0.17_196)]">
                        <span className="text-[oklch(78%_0.17_196)] mt-0.5" aria-hidden="true">→</span>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`${svc.highlight ? "btn-primary" : "btn-outline"} justify-center`}
                >
                  Get Started
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ─────────────────────────────────── */}
      <section aria-labelledby="comparison-heading" className="py-20 bg-[oklch(17%_0.065_242)]">
        <div className="container">
          <div className="text-center mb-10">
            <h2
              id="comparison-heading"
              className="text-3xl font-black text-white mb-3"
            >
              What's Included in Each Package
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table
              className="w-full"
              aria-label="Service package comparison"
            >
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-white/50 text-sm font-medium w-1/2" scope="col">Feature</th>
                  <th className="text-center py-3 px-4 text-white font-bold text-sm" scope="col">Diagnostic</th>
                  <th className="text-center py-3 px-4 text-[oklch(78%_0.17_196)] font-bold text-sm" scope="col">Sprint</th>
                  <th className="text-center py-3 px-4 text-white font-bold text-sm" scope="col">Advisory</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(({ feature, diagnostic, sprint, advisory }) => (
                  <tr key={feature} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4 text-white/70 text-sm">{feature}</td>
                    <td className="py-3 px-4 text-center">
                      {diagnostic
                        ? <CheckCircle size={16} className="text-[oklch(78%_0.17_196)] mx-auto" aria-label="Included" />
                        : <span className="text-white/20 text-lg mx-auto block text-center" aria-label="Not included">—</span>
                      }
                    </td>
                    <td className="py-3 px-4 text-center">
                      {sprint
                        ? <CheckCircle size={16} className="text-[oklch(78%_0.17_196)] mx-auto" aria-label="Included" />
                        : <span className="text-white/20 text-lg mx-auto block text-center" aria-label="Not included">—</span>
                      }
                    </td>
                    <td className="py-3 px-4 text-center">
                      {advisory
                        ? <CheckCircle size={16} className="text-[oklch(78%_0.17_196)] mx-auto" aria-label="Included" />
                        : <span className="text-white/20 text-lg mx-auto block text-center" aria-label="Not included">—</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section aria-labelledby="services-cta-heading" className="py-20">
        <div className="container text-center">
          <h2
            id="services-cta-heading"
            className="text-4xl font-black text-white mb-5"
          >
            Not Sure Which Package Is Right?
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            Start with a 30-minute discovery call. We'll assess your situation and recommend
            the right engagement level. No pressure, no pitch — just an honest assessment.
          </p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Book a Discovery Call
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
