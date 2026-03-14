import { Link } from "wouter";
import {
  ArrowRight, CheckCircle, TrendingUp, Users, Zap, BarChart3,
  ChevronRight, Droplets, Dumbbell, Heart, Building2, Star
} from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

const industries = [
  {
    id: "car-wash",
    icon: Droplets,
    title: "Car Wash Operations",
    tagline: "The highest-margin, most scalable location-based service business — when run right.",
    description: `The car wash industry is experiencing a membership revolution. Express tunnels with unlimited wash memberships are printing money for operators who understand the model — and bleeding out for those who don't.

The difference between a car wash generating $180K/month and one generating $95K/month from the same location is almost never the equipment. It's the operational systems, the membership strategy, and the conversion process at the pay station.

We specialize in Car Wash Operations Consulting because it's where we've spent the most time, seen the most failure patterns, and built the most proven solutions. From Membership Churn Recovery to Throughput Optimization to Simoniz Carbonite Graphene migration — we know this business at the operator level.`,
    valueQuestion: "How do car wash operators maximize membership revenue?",
    valueAnswer: `Membership revenue is the holy grail of the car wash business model. A member who pays $30/month generates $360/year in predictable, recurring revenue. The math is simple. The execution is not.

The operators who maximize membership revenue do three things consistently: they capture members aggressively at the pay station (35%+ capture rate), they retain those members through quality consistency and proactive communication (less than 8% monthly churn), and they upsell members into higher-tier packages over time.

Our Membership Retention Strategy addresses all three vectors. We've helped operators in Long Beach and the Inland Empire build membership programs that generate 60–70% of total revenue from recurring subscriptions — making the business recession-resistant and highly scalable.`,
    metrics: ["+38% Revenue", "2.1x Conversion", "-45% Churn"],
    link: "/car-wash-performance",
    linkLabel: "Full Car Wash Consulting Details",
  },
  {
    id: "med-spa",
    icon: Heart,
    title: "Medical Spa & Aesthetics",
    tagline: "High-ticket services, high-margin memberships, and high-stakes client retention.",
    description: `Medical spas and aesthetics practices face the same fundamental challenge as car washes: converting one-time service buyers into recurring membership revenue. The economics are even more compelling — a med spa member spending $200–$400/month is worth $2,400–$4,800 annually.

The operational challenges are different: staff retention in a licensed-professional environment, appointment utilization rates, treatment package attachment, and the critical importance of client experience consistency.

We bring the same systematic, data-driven approach to med spa operations that we apply to car wash consulting. The framework is identical: Diagnose the revenue leaks, Stabilize the operational systems, Scale the membership model.`,
    valueQuestion: "How do med spas reduce client churn and increase lifetime value?",
    valueAnswer: `Med spa client churn is driven by three factors: inconsistent treatment results, poor follow-up communication, and a lack of urgency to rebook. The operators who solve these problems build practices that generate 70%+ of revenue from returning clients.

Our approach starts with a full client journey audit. We map every touchpoint from first contact to rebooking, identify the drop-off points, and implement systems that keep clients engaged between visits. This includes automated follow-up sequences, loyalty tier structures, and staff training on rebooking conversion.

The result is a practice where the average client lifetime value increases by 40–60% within the first year of implementation.`,
    metrics: ["+42% LTV", "65% Retention", "+28% Rebooking"],
    link: "/contact",
    linkLabel: "Discuss Med Spa Consulting",
  },
  {
    id: "fitness",
    icon: Dumbbell,
    title: "Fitness Studios & Gyms",
    tagline: "Membership attrition is the fitness industry's biggest unsolved problem. We solve it.",
    description: `The fitness industry has a dirty secret: most studios churn through 50–80% of their membership base every year. The average member stays for 4–6 months. The economics only work if you're constantly replacing lost members with new ones — an expensive, exhausting treadmill.

The operators who break out of this cycle focus on retention first, acquisition second. They build communities, not just customer lists. They create accountability structures that make cancellation feel like a loss, not a relief.

We've applied the Innovista framework to fitness studio operations with the same results we achieve in car wash consulting: systematic identification of churn drivers, implementation of retention systems, and measurable improvement in member lifetime value.`,
    valueQuestion: "What's the most effective strategy for fitness studio member retention?",
    valueAnswer: `Fitness studio retention is won or lost in the first 30 days of membership. Members who achieve their first meaningful result within 30 days have a 70% higher 6-month retention rate than those who don't. This is the "Early Win" principle.

Our retention framework for fitness studios focuses on structured onboarding, progress tracking, and community integration. We implement check-in systems, milestone celebrations, and proactive outreach for members who are showing early warning signs of disengagement.

The operators who implement these systems see their average member tenure increase from 4–6 months to 10–14 months — a 2x+ improvement in lifetime value without changing their pricing or their product.`,
    metrics: ["+2.3x LTV", "-52% Churn", "+35% Referrals"],
    link: "/contact",
    linkLabel: "Discuss Fitness Consulting",
  },
  {
    id: "multi-location",
    icon: Building2,
    title: "Multi-Location Operations",
    tagline: "One location is a job. Multiple locations is a business. We help you run the business.",
    description: `The jump from one location to two — or from two to five — is where most operators hit a wall. The systems that worked when you were on-site every day break down when you can't be everywhere at once. Revenue per location drops. Quality becomes inconsistent. Staff accountability disappears.

Multi-location Business Turnaround is one of our core specializations. We've worked with operators across Southern California who were running profitable single locations but struggling to replicate that success at scale.

The solution is always the same: documented systems, KPI-driven accountability, and a management structure that doesn't depend on the owner being present. We build the operating playbook that makes your second, third, and fourth locations run like your first.`,
    valueQuestion: "How do you maintain quality and profitability across multiple car wash locations?",
    valueAnswer: `Multi-location consistency is a systems problem, not a people problem. When quality varies between locations, it's almost never because one location has better staff. It's because one location has better systems — and the other doesn't have systems at all.

Our Multi-location Business Turnaround framework starts with a cross-location audit. We benchmark each site against the others and against industry standards, identify the performance gaps, and build a unified operating playbook that every location runs from.

The playbook covers everything: opening and closing procedures, chemical application standards, customer service scripts, KPI reporting cadence, and management accountability structures. Operators who implement this framework see their underperforming locations reach parity with their best location within 60–90 days.`,
    metrics: ["+31% Revenue", "90-Day Parity", "3x Scalability"],
    link: "/contact",
    linkLabel: "Discuss Multi-Location Strategy",
  },
];

export default function Industries() {
  return (
    <PublicLayout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="industries-hero-heading"
        className="relative pt-32 pb-20 overflow-hidden grid-bg"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-[oklch(78%_0.17_196/0.05)] rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <div className="mono-label mb-4">Industries We Transform</div>
          <h1
            id="industries-hero-heading"
            className="text-5xl sm:text-6xl font-black text-white mb-5"
          >
            Location-Based Service{" "}
            <span className="gradient-text">Businesses</span>{" "}
            Are Our Specialty
          </h1>
          <p className="text-white/65 text-lg leading-relaxed mb-8">
            We focus on the industries where membership models, operational consistency,
            and Revenue Recovery strategies have the highest impact. If you run a location-based
            service business in Southern California, Long Beach, or the Inland Empire — we know your problems.
          </p>
          <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
            Request a Diagnostic
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── INDUSTRY SECTIONS ────────────────────────────────── */}
      <div className="py-8">
        {industries.map(({ id, icon: Icon, title, tagline, description, valueQuestion, valueAnswer, metrics, link, linkLabel }, index) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-heading`}
            className={`py-20 scroll-mt-20 ${index % 2 === 1 ? "bg-[oklch(17%_0.065_242)]" : ""}`}
          >
            <div className="container">
              {/* Industry Header */}
              <div className="flex items-start gap-5 mb-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0">
                  <Icon size={26} className="text-[oklch(13%_0.055_242)]" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id={`${id}-heading`}
                    className="text-3xl sm:text-4xl font-black text-white mb-2"
                  >
                    {title}
                  </h2>
                  <p className="text-[oklch(78%_0.17_196)] font-medium">{tagline}</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-10">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Overview */}
                  <div>
                    {description.split("\n\n").map((para, i) => (
                      <p key={i} className="text-white/65 leading-relaxed mb-4">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Value Section */}
                  <div className="value-section">
                    <h3 className="text-xl font-black text-white mb-4">{valueQuestion}</h3>
                    {valueAnswer.split("\n\n").map((para, i) => (
                      <p key={i} className="text-white/65 leading-relaxed mb-4">
                        {para}
                      </p>
                    ))}
                  </div>

                  <Link href={link} className="btn-outline inline-flex">
                    {linkLabel}
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                  {/* Metrics */}
                  <div className="glass-card p-5">
                    <h4 className="mono-label mb-4">Typical Results</h4>
                    <div className="space-y-3">
                      {metrics.map((m) => (
                        <div key={m} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-[oklch(78%_0.17_196)] flex-shrink-0" aria-hidden="true" />
                          <span className="text-white font-bold text-sm">{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="metric-card p-5">
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                      Ready to see what's possible for your{" "}
                      <span className="text-white font-semibold">{title.toLowerCase()}</span> operation?
                    </p>
                    <Link href="/contact" className="btn-primary w-full justify-center text-sm">
                      Book a Discovery Call
                    </Link>
                  </div>

                  {/* Framework reminder */}
                  <div className="glass-card p-4">
                    <p className="mono-label mb-3">The Innovista Framework</p>
                    {["Diagnose", "Stabilize", "Scale"].map((step, i) => (
                      <div key={step} className="flex items-center gap-3 mb-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0">
                          <span className="text-[oklch(13%_0.055_242)] text-[0.6rem] font-black">{i + 1}</span>
                        </div>
                        <span className="text-white/70 text-sm font-medium">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section aria-labelledby="industries-cta-heading" className="py-20 bg-[oklch(17%_0.065_242)]">
        <div className="container text-center">
          <div className="mono-label mb-4">Don't see your industry?</div>
          <h2
            id="industries-cta-heading"
            className="text-4xl font-black text-white mb-5"
          >
            If You Run a Location-Based Service Business,{" "}
            <span className="gradient-text">We Can Help.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
            The Innovista framework applies to any business where operational consistency,
            membership retention, and conversion optimization drive revenue. Let's talk.
          </p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Start the Conversation
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
