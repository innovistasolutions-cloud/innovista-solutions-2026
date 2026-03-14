import { Link } from "wouter";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663393455251/FeEF2istu5YTV25RKDN8QK/innovista_logo_3_86e064d3.png";

const serviceLinks = [
  { href: "/services", label: "Performance Diagnostic" },
  { href: "/services", label: "Turnaround Sprint" },
  { href: "/services", label: "Monthly Advisory" },
  { href: "/car-wash-performance", label: "Car Wash Consulting" },
  { href: "/industries", label: "Industries We Serve" },
];

const companyLinks = [
  { href: "/approach", label: "Our Approach" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
  { href: "/portal", label: "Client Portal" },
];

const serviceAreas = [
  "Southern California",
  "Long Beach, CA",
  "Inland Empire",
  "Los Angeles County",
  "San Bernardino County",
  "Riverside County",
  "Orange County",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="bg-[oklch(13%_0.055_242)] border-t border-white/8"
      aria-label="Site footer"
    >
      {/* CTA Banner */}
      <div className="border-b border-white/8">
        <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="mono-label mb-2">Ready to stop leaving money on the table?</p>
            <h2 className="text-2xl font-bold text-white">
              Start with a{" "}
              <span className="text-[oklch(78%_0.17_196)]">Site Performance Audit</span>
            </h2>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Request Your Audit
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-1">
          <Link href="/" aria-label="Innovista Solutions — Home">
            <img
              src={LOGO_URL}
              alt="Innovista Solutions logo — Car Wash Performance and Operations Consulting"
              width={140}
              height={48}
              className="h-10 w-auto object-contain mb-4"
              loading="lazy"
            />
          </Link>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            Operator-led consulting for car wash owners who are done leaving revenue on the table.
            We diagnose, stabilize, and scale your locations.
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-white/50">
              <MapPin size={14} className="text-[oklch(78%_0.17_196)] flex-shrink-0" aria-hidden="true" />
              <span>Long Beach, CA &amp; Southern California</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Mail size={14} className="text-[oklch(78%_0.17_196)] flex-shrink-0" aria-hidden="true" />
              <a
                href="mailto:info@innovistasolutions.com"
                className="hover:text-[oklch(78%_0.17_196)] transition-colors"
              >
                info@innovistasolutions.com
              </a>
            </div>
          </div>
        </div>

        {/* Services Column */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Services
          </h3>
          <ul className="space-y-2.5" role="list">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-white/55 text-sm hover:text-[oklch(78%_0.17_196)] transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-[oklch(78%_0.17_196)]"
                    aria-hidden="true"
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Column */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Company
          </h3>
          <ul className="space-y-2.5" role="list">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-white/55 text-sm hover:text-[oklch(78%_0.17_196)] transition-colors flex items-center gap-1.5 group"
                >
                  <ArrowRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-[oklch(78%_0.17_196)]"
                    aria-hidden="true"
                  />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Areas Column — Local SEO */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Service Areas
          </h3>
          <address className="not-italic">
            <ul className="space-y-2" role="list">
              {serviceAreas.map((area) => (
                <li key={area} className="flex items-center gap-2 text-sm text-white/55">
                  <MapPin size={12} className="text-[oklch(78%_0.17_196)] flex-shrink-0" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
          </address>
          <div className="mt-5 p-3 rounded-lg bg-white/4 border border-white/8">
            <p className="mono-label mb-1">Serving operators across</p>
            <p className="text-white/70 text-sm font-medium">
              Southern California — from Long Beach to the Inland Empire
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {currentYear} Innovista Solutions. All rights reserved.
            Car Wash Operations Consulting serving Southern California, Long Beach &amp; Inland Empire.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/faq" className="text-white/40 text-xs hover:text-white/60 transition-colors">
              FAQ
            </Link>
            <Link href="/contact" className="text-white/40 text-xs hover:text-white/60 transition-colors">
              Contact
            </Link>
            <Link href="/portal" className="text-white/40 text-xs hover:text-white/60 transition-colors">
              Client Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
