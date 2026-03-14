import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663393455251/FeEF2istu5YTV25RKDN8QK/innovista_logo_3_86e064d3.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/car-wash-performance", label: "Car Wash" },
  { href: "/industries", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Our Approach" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(13%_0.055_242/0.97)] backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="container flex items-center justify-between h-16"
      >
        {/* Logo */}
        <Link href="/" aria-label="Innovista Solutions — Home">
          <img
            src={LOGO_URL}
            alt="Innovista Solutions logo — Car Wash Performance and Operations Consulting"
            width={140}
            height={48}
            className="h-10 w-auto object-contain"
            loading="eager"
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-6" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`nav-link ${location === link.href ? "active" : ""}`}
                aria-current={location === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <Link href="/portal" className="btn-outline text-sm py-2 px-4">
              Client Portal
            </Link>
          ) : (
            <a href={getLoginUrl()} className="btn-outline text-sm py-2 px-4">
              Client Login
            </a>
          )}
          <Link href="/contact" className="btn-primary text-sm py-2 px-4">
            Request Audit
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-white/80 hover:text-[oklch(78%_0.17_196)] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-[oklch(17%_0.065_242/0.98)] backdrop-blur-md border-b border-white/5"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <ul className="container py-4 flex flex-col gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                    location === link.href
                      ? "text-[oklch(78%_0.17_196)] bg-white/5"
                      : "text-white/70 hover:text-[oklch(78%_0.17_196)] hover:bg-white/5"
                  }`}
                  aria-current={location === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3 border-t border-white/10 flex flex-col gap-2">
              {isAuthenticated ? (
                <Link href="/portal" className="btn-outline text-sm py-2.5 justify-center">
                  Client Portal
                </Link>
              ) : (
                <a href={getLoginUrl()} className="btn-outline text-sm py-2.5 justify-center">
                  Client Login
                </a>
              )}
              <Link href="/contact" className="btn-primary text-sm py-2.5 justify-center">
                Request Audit
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
