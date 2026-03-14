import { useState } from "react";
import { Link } from "wouter";
import {
  FileText, FolderOpen, BarChart3, Download, Lock,
  ChevronRight, BookOpen, ClipboardList, Activity,
  Shield, Upload, Search, Filter, Star
} from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import PublicLayout from "@/components/PublicLayout";

const CATEGORY_LABELS: Record<string, string> = {
  sales_script: "Sales Script",
  audit_checklist: "Audit Checklist",
  ops_log: "Operations Log",
  report: "Report",
  other: "Resource",
};

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  sales_script: FileText,
  audit_checklist: ClipboardList,
  ops_log: Activity,
  report: BarChart3,
  other: BookOpen,
};

const DEMO_RESOURCES = [
  {
    id: 1,
    title: "Pay Station Conversion Script — Membership Pitch",
    description: "The proven 90-second script that takes operators from 19% to 38% capture rate. Includes objection handling.",
    category: "sales_script",
    fileName: "pay-station-script-v3.pdf",
  },
  {
    id: 2,
    title: "30-Day Site Performance Audit Checklist",
    description: "The complete 87-point checklist we use in every Site Performance Audit. Covers throughput, conversion, chemical, and staff.",
    category: "audit_checklist",
    fileName: "site-performance-audit-checklist.pdf",
  },
  {
    id: 3,
    title: "Membership Churn Analysis Template",
    description: "Excel template for cohort-based churn analysis. Identify your drop-off timeline and calculate revenue impact.",
    category: "report",
    fileName: "membership-churn-template.xlsx",
  },
  {
    id: 4,
    title: "Daily Operations Log — Car Wash",
    description: "Shift-by-shift operations log template. Track CPH, capture rate, chemical cost, and incidents.",
    category: "ops_log",
    fileName: "daily-ops-log.pdf",
  },
  {
    id: 5,
    title: "KPI Dashboard Setup Guide",
    description: "Step-by-step guide to setting up your real-time KPI dashboard. Includes formulas and data sources.",
    category: "report",
    fileName: "kpi-dashboard-guide.pdf",
  },
  {
    id: 6,
    title: "Staff Incentive Structure Template",
    description: "Build a performance-based incentive program tied to capture rate, upsell rate, and quality scores.",
    category: "other",
    fileName: "staff-incentive-template.pdf",
  },
];

const DEMO_AUDIT_ITEMS = [
  {
    id: 1,
    title: "Greeter Position Analysis — Peak Hour Observation",
    type: "photo",
    locationName: "Long Beach Location",
    tags: "throughput,greeter,peak-hour",
    createdAt: new Date("2025-11-15"),
  },
  {
    id: 2,
    title: "Q4 2025 Site Performance Report",
    type: "report",
    locationName: "Inland Empire Location",
    tags: "quarterly-report,kpi,membership",
    createdAt: new Date("2025-12-01"),
  },
  {
    id: 3,
    title: "Chemical Cost Audit — November 2025",
    type: "checklist",
    locationName: "Long Beach Location",
    tags: "chemical,cost-per-car,graphene",
    createdAt: new Date("2025-11-30"),
  },
];

type Tab = "resources" | "audit-vault" | "kpis";

function ResourceCard({ resource }: { resource: typeof DEMO_RESOURCES[0] }) {
  const Icon = CATEGORY_ICONS[resource.category] ?? BookOpen;
  return (
    <div className="glass-card p-5 flex items-start gap-4 group hover:border-[oklch(78%_0.17_196/0.3)] transition-colors">
      <div className="w-10 h-10 rounded-lg bg-[oklch(78%_0.17_196/0.1)] border border-[oklch(78%_0.17_196/0.2)] flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="mono-label text-[0.6rem] mb-1 block">{CATEGORY_LABELS[resource.category]}</span>
            <h3 className="text-white font-semibold text-sm leading-snug mb-1">{resource.title}</h3>
            <p className="text-white/50 text-xs leading-relaxed">{resource.description}</p>
          </div>
          <button
            className="flex-shrink-0 w-8 h-8 rounded-lg bg-[oklch(78%_0.17_196/0.1)] hover:bg-[oklch(78%_0.17_196/0.2)] border border-[oklch(78%_0.17_196/0.2)] flex items-center justify-center transition-colors"
            aria-label={`Download ${resource.title}`}
            onClick={() => {}}
          >
            <Download size={14} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-white/30 text-xs">{resource.fileName}</span>
        </div>
      </div>
    </div>
  );
}

function AuditItemCard({ item }: { item: typeof DEMO_AUDIT_ITEMS[0] }) {
  const typeColors: Record<string, string> = {
    photo: "text-[oklch(78%_0.17_196)]",
    report: "text-[oklch(68%_0.22_145)]",
    checklist: "text-[oklch(75%_0.15_60)]",
    video: "text-[oklch(70%_0.2_25)]",
  };
  return (
    <div className="glass-card p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span className={`mono-label text-[0.6rem] mb-1 block ${typeColors[item.type] ?? "text-white/50"}`}>
            {item.type.toUpperCase()}
          </span>
          <h3 className="text-white font-semibold text-sm">{item.title}</h3>
        </div>
        <button
          className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
          aria-label={`Download ${item.title}`}
        >
          <Download size={14} className="text-white/50" aria-hidden="true" />
        </button>
      </div>
      <div className="flex items-center gap-3 text-xs text-white/40">
        <span>{item.locationName}</span>
        <span aria-hidden="true">·</span>
        <span>{item.createdAt.toLocaleDateString()}</span>
      </div>
      {item.tags && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {item.tags.split(",").map((tag) => (
            <span key={tag} className="text-[0.6rem] bg-white/5 text-white/40 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function KPIDashboard() {
  const kpis = [
    { label: "Member Capture Rate", value: "34%", target: "38%", trend: "+5%", status: "improving" },
    { label: "Monthly Churn Rate", value: "6.2%", target: "< 5%", trend: "-1.8%", status: "improving" },
    { label: "Cars Per Hour (Peak)", value: "58 CPH", target: "65 CPH", trend: "+8 CPH", status: "improving" },
    { label: "Chemical Cost-Per-Car", value: "$1.28", target: "< $1.20", trend: "-$0.22", status: "improving" },
    { label: "Net Membership Growth", value: "+127", target: "+150/mo", trend: "+42", status: "on-track" },
    { label: "Avg Ticket (Non-Member)", value: "$21.50", target: "$24", trend: "+$1.20", status: "improving" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-bold">KPI Dashboard</h3>
          <p className="text-white/50 text-xs mt-0.5">Last updated: March 13, 2026 · Long Beach Location</p>
        </div>
        <div className="mono-label text-[0.6rem] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[oklch(68%_0.22_145)] animate-pulse" aria-hidden="true" />
          Live Data
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpis.map(({ label, value, target, trend, status }) => (
          <div key={label} className="metric-card p-5">
            <p className="text-white/50 text-xs mb-2">{label}</p>
            <div className="text-2xl font-black text-white mb-1">{value}</div>
            <div className="flex items-center justify-between">
              <span className="text-white/30 text-xs">Target: {target}</span>
              <span className={`text-xs font-bold ${trend.startsWith("+") || trend.startsWith("-$0") || trend.startsWith("-1") ? "text-[oklch(68%_0.22_145)]" : "text-[oklch(70%_0.2_25)]"}`}>
                {trend}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 glass-card p-5 border-[oklch(78%_0.17_196/0.15)]">
        <div className="flex items-center gap-3 mb-3">
          <Star size={16} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
          <h4 className="text-white font-bold text-sm">Nova's Recommendation</h4>
        </div>
        <p className="text-white/65 text-sm leading-relaxed">
          Your capture rate is trending up but still 4 points below target. The biggest opportunity
          right now is your Thursday–Friday peak window — your greeter coverage drops at 3pm and
          you're losing 12–15 conversion opportunities per hour. Recommend adjusting shift overlap
          by 30 minutes.
        </p>
      </div>
    </div>
  );
}

export default function Portal() {
  const { isAuthenticated, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("resources");
  const [searchQuery, setSearchQuery] = useState("");

  if (loading) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-white/50">Loading...</div>
        </div>
      </PublicLayout>
    );
  }

  if (!isAuthenticated) {
    return (
      <PublicLayout>
        <section
          aria-labelledby="portal-login-heading"
          className="min-h-screen flex items-center justify-center pt-20 pb-20 grid-bg"
        >
          <div className="container max-w-md text-center">
            <div className="w-16 h-16 rounded-2xl bg-[oklch(78%_0.17_196/0.1)] border border-[oklch(78%_0.17_196/0.2)] flex items-center justify-center mx-auto mb-6">
              <Lock size={28} className="text-[oklch(78%_0.17_196)]" aria-hidden="true" />
            </div>
            <h1
              id="portal-login-heading"
              className="text-3xl font-black text-white mb-4"
            >
              Client Portal
            </h1>
            <p className="text-white/65 leading-relaxed mb-8">
              The Innovista Client Portal gives you access to your Sales Scripts,
              Audit Checklists, Operations Logs, and real-time KPI dashboard.
              Sign in with your Innovista account to continue.
            </p>
            <a
              href={getLoginUrl()}
              className="btn-primary justify-center w-full"
            >
              Sign In to Client Portal
              <ChevronRight size={16} aria-hidden="true" />
            </a>
            <p className="text-white/35 text-xs mt-4">
              Not a client yet?{" "}
              <Link href="/contact" className="text-[oklch(78%_0.17_196)] hover:underline">
                Request a consultation
              </Link>
            </p>
          </div>
        </section>
      </PublicLayout>
    );
  }

  const filteredResources = DEMO_RESOURCES.filter(
    (r) =>
      !searchQuery ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "resources", label: "Resources", icon: FolderOpen },
    { id: "audit-vault", label: "Audit Vault", icon: Shield },
    { id: "kpis", label: "KPI Dashboard", icon: BarChart3 },
  ];

  return (
    <PublicLayout>
      {/* ── PORTAL HEADER ────────────────────────────────────── */}
      <section
        aria-labelledby="portal-heading"
        className="pt-28 pb-8 bg-[oklch(17%_0.065_242)] border-b border-white/8"
      >
        <div className="container">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="mono-label mb-2">Client Portal</div>
              <h1
                id="portal-heading"
                className="text-3xl font-black text-white"
              >
                Your Innovista{" "}
                <span className="gradient-text">Command Center</span>
              </h1>
            </div>
            <Link href="/contact" className="btn-outline text-sm">
              Contact Your Advisor
            </Link>
          </div>

          {/* Tabs */}
          <nav
            className="flex gap-1 mt-8"
            role="tablist"
            aria-label="Portal sections"
          >
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                role="tab"
                aria-selected={activeTab === id}
                aria-controls={`panel-${id}`}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[oklch(78%_0.17_196)] ${
                  activeTab === id
                    ? "bg-[oklch(13%_0.055_242)] text-white border-t border-l border-r border-white/10"
                    : "text-white/50 hover:text-white/80"
                }`}
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* ── PORTAL CONTENT ───────────────────────────────────── */}
      <section className="py-10">
        <div className="container">
          {/* Resources Tab */}
          {activeTab === "resources" && (
            <div
              id="panel-resources"
              role="tabpanel"
              aria-label="Resources"
            >
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <div>
                  <h2 className="text-xl font-black text-white">Sales Scripts &amp; Checklists</h2>
                  <p className="text-white/50 text-sm mt-0.5">
                    Your complete library of Innovista operational tools
                  </p>
                </div>
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-[oklch(22%_0.07_242)] border border-white/10 rounded-lg pl-8 pr-4 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[oklch(78%_0.17_196)] w-56"
                    aria-label="Search resources"
                  />
                </div>
              </div>

              {filteredResources.length === 0 ? (
                <div className="text-center py-16 text-white/40">
                  No resources match your search.
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredResources.map((r) => (
                    <ResourceCard key={r.id} resource={r} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Audit Vault Tab */}
          {activeTab === "audit-vault" && (
            <div
              id="panel-audit-vault"
              role="tabpanel"
              aria-label="Audit Vault"
            >
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <div>
                  <h2 className="text-xl font-black text-white">Audit Vault</h2>
                  <p className="text-white/50 text-sm mt-0.5">
                    Site photos, reports, and audit records from your engagement
                  </p>
                </div>
                <button className="btn-outline text-sm flex items-center gap-2">
                  <Upload size={14} aria-hidden="true" />
                  Upload File
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {DEMO_AUDIT_ITEMS.map((item) => (
                  <AuditItemCard key={item.id} item={item} />
                ))}
              </div>

              <div className="mt-8 glass-card p-6 border-dashed border-2 border-white/10 text-center">
                <Upload size={24} className="text-white/30 mx-auto mb-3" aria-hidden="true" />
                <p className="text-white/50 text-sm mb-3">
                  Upload site photos, reports, or audit documents to your vault
                </p>
                <button className="btn-outline text-sm">
                  Choose Files
                </button>
              </div>
            </div>
          )}

          {/* KPI Dashboard Tab */}
          {activeTab === "kpis" && (
            <div
              id="panel-kpis"
              role="tabpanel"
              aria-label="KPI Dashboard"
            >
              <KPIDashboard />
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
