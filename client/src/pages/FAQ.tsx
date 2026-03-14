import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const faqs = [
  {
    category: "Getting Started",
    items: [
      {
        q: "What is a Site Performance Audit and what does it cover?",
        a: "A Site Performance Audit is our 30-day deep-dive into your car wash or location-based service operation. We analyze your KPIs (cars per hour, member capture rate, churn rate, chemical cost-per-car), walk your site during peak and off-peak hours, interview your staff, and review 90 days of POS and membership data. The output is a prioritized fix list ranked by revenue impact, plus a 90-day execution roadmap. Most operators discover $8,000–$22,000 in monthly revenue leaks they didn't know existed.",
      },
      {
        q: "How long does it take to see results from Car Wash Operations Consulting?",
        a: "Quick wins typically appear within the first 30 days — especially on pay station conversion and throughput. Our clients in Southern California and the Inland Empire see measurable Revenue Recovery within 30–60 days of implementing the playbook. The full 90-day Turnaround Sprint produces an average of +38% revenue improvement. Membership retention improvements take 60–90 days to fully materialize as the new systems take hold.",
      },
      {
        q: "Do you work with single-location operators or only multi-location groups?",
        a: "Both. We work with single-location operators who are struggling to hit their potential, and with multi-location groups who need a systematic approach to Multi-location Business Turnaround. The framework is the same — Diagnose, Stabilize, Scale — but the implementation differs based on your situation. Many of our single-location clients are preparing for expansion, and we help them build the systems that make that expansion viable.",
      },
      {
        q: "What industries do you serve beyond car washes?",
        a: "Our primary focus is Car Wash Operations Consulting, but we also work with medical spas, fitness studios, and other location-based service businesses where membership models and operational consistency drive revenue. The Innovista framework applies wherever you have recurring membership revenue, a physical service location, and a team that needs to execute consistently.",
      },
    ],
  },
  {
    category: "Membership & Retention",
    items: [
      {
        q: "How do you reduce membership churn in a car wash?",
        a: "Membership churn is almost always caused by three things: inconsistent wash quality, poor onboarding experience, and zero proactive retention communication. Our Membership Retention Strategy starts with a churn cohort analysis — we identify exactly when members are canceling and why. Then we implement a 30-60-90 day retention cadence, automated check-in communications, quality consistency standards, and a cancellation prevention script for your staff. Operators who implement this system see churn drop by 40–50% within 60 days.",
      },
      {
        q: "What is a good member capture rate at the pay station?",
        a: "The industry benchmark for high-performing car wash sites is 35–42% member capture rate. Most operators we audit are running at 15–22%. That gap represents significant unrealized revenue — at a 500-car-per-day site, moving from 20% to 35% capture rate means 75 additional members per day. At $30/month, that's $2,250/day in new recurring revenue potential. Our Car Wash Operations Consulting includes a full pay station conversion audit and script rebuild to close this gap.",
      },
      {
        q: "How do you improve member capture rate at the kiosk?",
        a: "Member capture rate is determined by three factors: the quality of your kiosk script, the urgency of your offer, and whether your staff reinforces the pitch. We rebuild the script, implement a time-limited urgency offer, reposition your staff for maximum reinforcement, and set up conversion tracking so you can see the improvement in real time. Our clients typically see capture rate improvements of 2x within 30–60 days of implementation.",
      },
    ],
  },
  {
    category: "Operations & Performance",
    items: [
      {
        q: "How do you optimize car wash throughput (cars per hour)?",
        a: "Throughput optimization starts with a timing study — we time every stage of your wash process and identify the exact bottleneck points. Most throughput issues come from greeter positioning, loader inefficiency, or equipment calibration problems. We've helped operators go from 45 CPH to 62 CPH through process changes alone, with no capital investment. The Simoniz Carbonite Graphene migration also contributes to throughput by reducing application time and improving flow.",
      },
      {
        q: "What is Simoniz Carbonite Graphene and why does it matter?",
        a: "Simoniz Carbonite Graphene is a premium vehicle surface protection chemistry that delivers superior hydrophobic performance and longer-lasting protection compared to traditional ceramic systems. For car wash operators, it matters for two reasons: it justifies premium membership pricing (members can see and feel the difference), and it can reduce chemical cost-per-car through lower application volume requirements. Operators who have made this migration report 15–22% increases in premium package attachment rates.",
      },
      {
        q: "How do you reduce chemical cost-per-car without sacrificing quality?",
        a: "Chemical cost reduction is a measurement and calibration problem. Most operators don't track cost-per-car by product line, by shift, or by wash package — so they can't identify where the waste is happening. We set up the tracking systems, audit your current dilution ratios and application rates, calibrate your equipment, and identify the specific products where you're over-applying. Our clients see 25–35% chemical cost reductions while simultaneously improving wash quality scores.",
      },
    ],
  },
  {
    category: "Working With Innovista",
    items: [
      {
        q: "Do you work remotely or do you come on-site?",
        a: "Both, depending on the engagement. The Performance Diagnostic and Turnaround Sprint include regular on-site visits — we believe you can't fix what you haven't seen. For Southern California, Long Beach, and Inland Empire operators, we're typically on-site weekly during the Turnaround Sprint. The Monthly Advisory engagement is primarily remote with quarterly on-site reviews. We don't believe in consulting from a distance — real operational improvement requires being in the building.",
      },
      {
        q: "What makes Innovista different from other consulting firms?",
        a: "We're operators first, consultants second. Our team has 20+ years of boots-on-the-ground experience running location-based service businesses. We don't hand you a report and disappear — we embed in your operation and execute alongside your team. We speak in terms of ROI, efficiency, and execution — not frameworks, methodologies, or corporate jargon. And we measure our success by your numbers, not by the quality of our presentations.",
      },
      {
        q: "What is Nova and how does it help my operation?",
        a: "Nova is Innovista's proprietary AI operations specialist. She monitors your conversion rates, membership churn, and team performance in real-time, and provides diagnostic insights in plain operator language. Nova understands car wash KPIs — Member Capture Rates, Chemical Cost-per-car, Throughput Bottlenecks — and she's available 24/7 to help you identify issues before they become problems. Access to Nova is included in the Monthly Advisory engagement.",
      },
      {
        q: "How do I get started?",
        a: "The first step is a 30-minute discovery call. We'll review your situation, identify the biggest opportunities, and recommend the right engagement level. There's no commitment required for the discovery call — it's just an honest conversation about what's possible for your operation. Fill out the contact form or email us directly at info@innovistasolutions.com.",
      },
    ],
  },
];

// Flatten for schema
const allFaqs = faqs.flatMap((cat) => cat.items);

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = q.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);

  return (
    <div className="border-b border-white/8 last:border-0">
      <button
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-answer-${id}`}
        id={`faq-question-${id}`}
      >
        <span className="text-white font-semibold text-sm leading-relaxed group-hover:text-[oklch(78%_0.17_196)] transition-colors">
          {q}
        </span>
        <span className="flex-shrink-0 mt-0.5" aria-hidden="true">
          {open
            ? <ChevronUp size={18} className="text-[oklch(78%_0.17_196)]" />
            : <ChevronDown size={18} className="text-white/40 group-hover:text-[oklch(78%_0.17_196)] transition-colors" />
          }
        </span>
      </button>
      {open && (
        <div
          id={`faq-answer-${id}`}
          role="region"
          aria-labelledby={`faq-question-${id}`}
          className="pb-5"
        >
          <p className="text-white/65 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <PublicLayout>
      {/* FAQ Schema for Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": allFaqs.map(({ q, a }) => ({
              "@type": "Question",
              "name": q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": a,
              },
            })),
          }),
        }}
      />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="faq-hero-heading"
        className="relative pt-32 pb-16 overflow-hidden grid-bg"
      >
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <div className="mono-label mb-4">Frequently Asked Questions</div>
          <h1
            id="faq-hero-heading"
            className="text-5xl sm:text-6xl font-black text-white mb-5"
          >
            Car Wash Consulting{" "}
            <span className="gradient-text">FAQ</span>
          </h1>
          <p className="text-white/65 text-lg leading-relaxed">
            Straight answers to the questions car wash operators ask us most.
            No fluff. No consultant-speak.
          </p>
        </div>
      </section>

      {/* ── FAQ SECTIONS ─────────────────────────────────────── */}
      <section aria-labelledby="faq-content-heading" className="py-20">
        <div className="container max-w-3xl mx-auto">
          <h2 id="faq-content-heading" className="sr-only">FAQ Categories</h2>
          <div className="space-y-10">
            {faqs.map(({ category, items }) => (
              <section key={category} aria-labelledby={`faq-cat-${category.replace(/\s/g, "-").toLowerCase()}`}>
                <h3
                  id={`faq-cat-${category.replace(/\s/g, "-").toLowerCase()}`}
                  className="mono-label mb-5 pb-3 border-b border-white/8"
                >
                  {category}
                </h3>
                <div className="glass-card px-6">
                  {items.map(({ q, a }) => (
                    <FAQItem key={q} q={q} a={a} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 metric-card p-8 text-center">
            <h2 className="text-2xl font-black text-white mb-3">
              Still Have Questions?
            </h2>
            <p className="text-white/60 mb-6">
              The fastest way to get answers is a 30-minute discovery call.
              We'll assess your specific situation and tell you exactly what we'd do.
            </p>
            <Link href="/contact" className="btn-primary">
              Book a Discovery Call
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
