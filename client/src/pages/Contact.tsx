import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, MapPin, Mail, Clock, CheckCircle, Send } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

const serviceAreas = [
  { region: "Southern California", desc: "Full-service consulting across the SoCal market" },
  { region: "Long Beach, CA", desc: "Our home base — deep local operator network" },
  { region: "Inland Empire", desc: "San Bernardino & Riverside Counties" },
  { region: "Los Angeles County", desc: "LA metro area operators" },
  { region: "Orange County", desc: "OC car wash and service business operators" },
];

const contactReasons = [
  "Site Performance Audit",
  "Turnaround Sprint",
  "Monthly Advisory",
  "Multi-location Strategy",
  "Membership Retention Help",
  "General Inquiry",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessName: "",
    locations: "",
    reason: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const notifyOwner = trpc.system.notifyOwner.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await notifyOwner.mutateAsync({
        title: `New Contact: ${formData.reason || "General Inquiry"} — ${formData.name}`,
        content: `Name: ${formData.name}\nEmail: ${formData.email}\nBusiness: ${formData.businessName}\nLocations: ${formData.locations}\nReason: ${formData.reason}\n\nMessage:\n${formData.message}`,
      });
      setSubmitted(true);
      toast.success("Message sent! We'll be in touch within 24 hours.");
    } catch {
      toast.error("Something went wrong. Please try again or email us directly.");
    }
  };

  return (
    <PublicLayout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative pt-32 pb-16 overflow-hidden grid-bg"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[oklch(78%_0.17_196/0.06)] rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10 max-w-3xl">
          <div className="mono-label mb-4">Let's Talk</div>
          <h1
            id="contact-hero-heading"
            className="text-5xl sm:text-6xl font-black text-white mb-5"
          >
            Request Your{" "}
            <span className="gradient-text">Site Performance Audit</span>
          </h1>
          <p className="text-white/65 text-lg leading-relaxed">
            We work with car wash operators across{" "}
            <strong className="text-white">Southern California</strong>,{" "}
            <strong className="text-white">Long Beach</strong>, and the{" "}
            <strong className="text-white">Inland Empire</strong>. Fill out the form below
            and we'll respond within 24 hours with a proposed next step.
          </p>
        </div>
      </section>

      {/* ── CONTACT GRID ─────────────────────────────────────── */}
      <section aria-labelledby="contact-form-heading" className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 id="contact-form-heading" className="sr-only">Contact Form</h2>

              {submitted ? (
                <div className="glass-card p-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-[oklch(68%_0.22_145/0.15)] border border-[oklch(68%_0.22_145/0.3)] flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={32} className="text-[oklch(68%_0.22_145)]" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-3">Message Received.</h3>
                  <p className="text-white/65 leading-relaxed mb-6">
                    We'll review your information and reach out within 24 hours with a proposed
                    next step. In the meantime, check out our approach to see exactly what
                    we'll cover in your first call.
                  </p>
                  <Link href="/approach" className="btn-outline">
                    See Our 90-Day Process
                  </Link>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="glass-card p-8 space-y-5"
                  aria-label="Contact form"
                  noValidate
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-white/70 text-sm font-medium mb-2">
                        Full Name <span className="text-[oklch(58%_0.22_25)]" aria-label="required">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[oklch(22%_0.07_242)] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[oklch(78%_0.17_196)] transition-colors"
                        placeholder="Your name"
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-white/70 text-sm font-medium mb-2">
                        Email Address <span className="text-[oklch(58%_0.22_25)]" aria-label="required">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[oklch(22%_0.07_242)] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[oklch(78%_0.17_196)] transition-colors"
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-business" className="block text-white/70 text-sm font-medium mb-2">
                        Business Name
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className="w-full bg-[oklch(22%_0.07_242)] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[oklch(78%_0.17_196)] transition-colors"
                        placeholder="Your car wash name"
                        autoComplete="organization"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-locations" className="block text-white/70 text-sm font-medium mb-2">
                        Number of Locations
                      </label>
                      <select
                        id="contact-locations"
                        value={formData.locations}
                        onChange={(e) => setFormData({ ...formData, locations: e.target.value })}
                        className="w-full bg-[oklch(22%_0.07_242)] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[oklch(78%_0.17_196)] transition-colors"
                      >
                        <option value="" className="bg-[oklch(22%_0.07_242)]">Select...</option>
                        <option value="1" className="bg-[oklch(22%_0.07_242)]">1 location</option>
                        <option value="2-3" className="bg-[oklch(22%_0.07_242)]">2–3 locations</option>
                        <option value="4-9" className="bg-[oklch(22%_0.07_242)]">4–9 locations</option>
                        <option value="10+" className="bg-[oklch(22%_0.07_242)]">10+ locations</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-reason" className="block text-white/70 text-sm font-medium mb-2">
                      What Do You Need Help With?
                    </label>
                    <select
                      id="contact-reason"
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full bg-[oklch(22%_0.07_242)] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[oklch(78%_0.17_196)] transition-colors"
                    >
                      <option value="" className="bg-[oklch(22%_0.07_242)]">Select a service...</option>
                      {contactReasons.map((r) => (
                        <option key={r} value={r} className="bg-[oklch(22%_0.07_242)]">{r}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-white/70 text-sm font-medium mb-2">
                      Tell Us About Your Situation <span className="text-[oklch(58%_0.22_25)]" aria-label="required">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[oklch(22%_0.07_242)] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[oklch(78%_0.17_196)] transition-colors resize-none"
                      placeholder="What's your biggest operational challenge right now? The more specific, the better."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={notifyOwner.isPending}
                    className="btn-primary w-full justify-center py-3.5"
                    aria-busy={notifyOwner.isPending}
                  >
                    {notifyOwner.isPending ? "Sending..." : "Send Message"}
                    <Send size={16} aria-hidden="true" />
                  </button>

                  <p className="text-white/35 text-xs text-center">
                    We respond within 24 hours. No spam, no pitch decks — just a straight conversation.
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Contact info */}
              <div className="glass-card p-6">
                <h3 className="text-white font-bold mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail size={16} className="text-[oklch(78%_0.17_196)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-white/50 text-xs mb-0.5">Email</p>
                      <a
                        href="mailto:info@innovistasolutions.com"
                        className="text-white text-sm hover:text-[oklch(78%_0.17_196)] transition-colors"
                      >
                        info@innovistasolutions.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-[oklch(78%_0.17_196)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-white/50 text-xs mb-0.5">Based In</p>
                      <p className="text-white text-sm">Long Beach, CA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={16} className="text-[oklch(78%_0.17_196)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-white/50 text-xs mb-0.5">Response Time</p>
                      <p className="text-white text-sm">Within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service areas */}
              <div className="glass-card p-6">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <MapPin size={16} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
                  Service Areas
                </h3>
                <address className="not-italic space-y-3">
                  {serviceAreas.map(({ region, desc }) => (
                    <div key={region}>
                      <p className="text-white text-sm font-medium">{region}</p>
                      <p className="text-white/45 text-xs">{desc}</p>
                    </div>
                  ))}
                </address>
              </div>

              {/* What to expect */}
              <div className="metric-card p-5">
                <h3 className="text-white font-bold text-sm mb-3">What Happens Next</h3>
                {[
                  "We review your message within 24 hours",
                  "Schedule a 30-minute discovery call",
                  "We assess your situation and recommend an engagement",
                  "You decide if it's the right fit — no pressure",
                ].map((step, i) => (
                  <div key={step} className="flex items-start gap-3 mb-2">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[oklch(78%_0.17_196)] to-[oklch(58%_0.18_196)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[oklch(13%_0.055_242)] text-[0.6rem] font-black">{i + 1}</span>
                    </div>
                    <p className="text-white/65 text-xs leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
