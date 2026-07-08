import { useState } from "react";
import {
  Check,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Zap,
  Eye,
  FileText,
  Menu,
  X,
  AlertTriangle,
  Download,
  Search,
  CheckCircle2,
  Layers,
  Package,
  RotateCcw,
  Star,
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const messyLayers = [
  { name: "Rectangle 23", issue: "Bad name" },
  { name: "Frame 74", issue: "Bad name" },
  { name: "Group 9", issue: "Hidden" },
  { name: "Text 18", issue: "Bad name" },
  { name: "Ellipse 4", issue: "Bad name" },
  { name: "Rectangle 102", issue: "Bad name" },
];

const cleanLayers = [
  { name: "Button / Primary" },
  { name: "Icon / Arrow Right" },
  { name: "Card / Feature" },
  { name: "Heading / Display" },
  { name: "Avatar / User" },
  { name: "Nav / Desktop" },
];

const features = [
  { icon: Search, title: "Scan Messy Files", desc: "Automatically analyze your entire Figma project for every type of issue in seconds.", color: "blue" },
  { icon: Layers, title: "Smart Layer Renaming", desc: "Rename hundreds of bad layer names instantly with intelligent pattern detection.", color: "violet" },
  { icon: Eye, title: "Hidden Layer Detection", desc: "Surface hidden elements that silently clutter your files and confuse collaborators.", color: "pink" },
  { icon: Zap, title: "One Click Cleanup", desc: "Fix every issue across your entire file in seconds, not hours of manual work.", color: "cyan" },
  { icon: FileText, title: "Export Client Reports", desc: "Generate clean, professional reports that make your handoffs look outstanding.", color: "blue" },
  { icon: Package, title: "Professional Handoff", desc: "Deliver organized Figma projects every single time, without exception.", color: "violet" },
];

const problems = [
  { title: "Bad Layer Names", items: ["Rectangle 23", "Frame 74", "Group 9", "Text 18"], icon: AlertTriangle, color: "orange", isList: true },
  { title: "Hidden Layers", items: ["Forgotten hidden objects accumulate inside files over time and clutter your workspace."], icon: Eye, color: "yellow", isList: false },
  { title: "Messy Client Handoff", items: ["Clients receive confusing layer structures they cannot navigate or understand."], icon: FileText, color: "red", isList: false },
  { title: "Hours Wasted", items: ["Designers spend hours cleaning files manually before every single client delivery."], icon: RotateCcw, color: "pink", isList: false },
];

const steps = [
  { n: "01", title: "Install Cleaner Pro", desc: "Find Cleaner Pro in the Figma Community and install it to your workspace in seconds." },
  { n: "02", title: "Open Your Figma File", desc: "Open any design file — from a quick mockup to a complex multi-page design system." },
  { n: "03", title: "Click Scan File", desc: "One click to scan every layer, detect every issue, and review the complete report." },
  { n: "04", title: "Export Client-Ready File", desc: "Fix everything automatically and export a professional, handoff-ready Figma project." },
];

const pricing = [
  {
    name: "Starter", price: "$6", period: "One-Time", tag: "Perfect for freelancers",
    features: ["Core Cleanup", "Smart Renaming", "Export Reports", "12 months of updates"],
    cta: "Get Cleaner Pro", highlight: false, badge: null,
  },
  {
    name: "Pro Monthly", price: "$12", period: "/month", tag: "Unlimited Usage",
    features: ["Everything in Starter", "Priority Support", "Latest Features", "Plugin Updates", "Unlimited Scans"],
    cta: "Get Cleaner Pro", highlight: true, badge: "Most Popular",
  },
  {
    name: "Pro Yearly", price: "$99", period: "/year", tag: "Best Value — Save 31%",
    features: ["Everything in Pro", "Unlimited Everything", "Priority Support", "All Future Updates", "Premium Features"],
    cta: "Get Cleaner Pro", highlight: false, badge: "Best Value",
  },
];

const testimonials = [
  { quote: "I cleaned an entire client project in under one minute. Cleaner Pro is the most useful Figma plugin I have ever installed.", role: "Freelance UI Designer", name: "Sarah M.", initials: "SM" },
  { quote: "This plugin should honestly be part of Figma itself. It is that good. A complete game-changer for professional handoffs.", role: "Senior Product Designer", name: "Alex K.", initials: "AK" },
  { quote: "Cleaner Pro saves my team hours every single week. The smart layer renaming alone was worth every penny.", role: "Creative Director", name: "Jordan L.", initials: "JL" },
];

const faqs = [
  { q: "Does Cleaner Pro work with every Figma file?", a: "Yes. Cleaner Pro works with any Figma file — from small single-page mockups to large multi-page design systems with thousands of layers and components." },
  { q: "Can I use Cleaner Pro commercially?", a: "Absolutely. All plans include a full commercial license. Use Cleaner Pro on client projects, charge for your work, and deliver professional results without restriction." },
  { q: "Does Cleaner Pro upload my files?", a: "No. Cleaner Pro runs entirely within Figma's plugin sandbox. Your files never leave Figma's servers — complete privacy and security guaranteed." },
  { q: "How does the Scan File feature work?", a: "Cleaner Pro scans every layer in your file, identifies bad auto-generated names, hidden elements, and empty groups, then gives you a full interactive report with one-click fixes." },
  { q: "Can I export reports for clients?", a: "Yes. Pro plans include professional report export so you can show clients exactly what was cleaned, making your handoff process transparent and trustworthy." },
  { q: "Will I receive future updates?", a: "Starter includes updates for 12 months. Pro Monthly and Pro Yearly include all future updates and new features for as long as your subscription is active." },
  { q: "Can I use Cleaner Pro with large design systems?", a: "Yes. Cleaner Pro is optimized for large files and design systems. It handles thousands of layers efficiently without impacting Figma performance." },
];

const logos = ["Figma", "Framer", "Notion", "Slack", "Linear", "Adobe"];

// ── Color map ─────────────────────────────────────────────────────────────────

const colors: Record<string, { text: string; bg: string; border: string }> = {
  blue:   { text: "text-blue-400",   bg: "bg-blue-500/10",   border: "border-blue-500/20"   },
  violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  pink:   { text: "text-pink-400",   bg: "bg-pink-500/10",   border: "border-pink-500/20"   },
  cyan:   { text: "text-cyan-400",   bg: "bg-cyan-500/10",   border: "border-cyan-500/20"   },
  orange: { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  yellow: { text: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  red:    { text: "text-red-400",    bg: "bg-red-500/10",    border: "border-red-500/20"    },
};

// ── Plugin window ─────────────────────────────────────────────────────────────

function StatusPill({ variant, icon, text }: { variant: "blue" | "violet" | "orange" | "emerald"; icon: React.ReactNode; text: string }) {
  const v = {
    blue:    { bg: "rgba(59,130,246,0.08)",  border: "rgba(59,130,246,0.2)",  color: "rgba(147,197,253,0.9)"  },
    violet:  { bg: "rgba(139,92,246,0.08)",  border: "rgba(139,92,246,0.2)",  color: "rgba(196,181,253,0.9)"  },
    orange:  { bg: "rgba(249,115,22,0.08)",  border: "rgba(249,115,22,0.2)",  color: "rgba(253,186,116,0.9)"  },
    emerald: { bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.2)",  color: "rgba(110,231,183,0.9)"  },
  }[variant];
  return (
    <div className="rounded-xl px-3 py-2 flex items-center gap-2" style={{ background: v.bg, border: `1px solid ${v.border}` }}>
      {icon}
      <span className="text-[11px]" style={{ color: v.color, fontFamily: "'DM Sans', sans-serif" }}>{text}</span>
    </div>
  );
}

function PluginBtn({ onClick, gradient, glow, icon, label, disabled = false }: { onClick?: () => void; gradient: string; glow: string; icon: React.ReactNode; label: string; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full py-2.5 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed"
      style={{ background: gradient, boxShadow: `0 0 24px ${glow}`, fontFamily: "'DM Sans', sans-serif" }}
    >
      {icon}
      {label}
    </button>
  );
}

function PluginWindow() {
  const [state, setState] = useState<"idle" | "scanning" | "scanned" | "fixed">("idle");

  const handleScan = () => {
    setState("scanning");
    setTimeout(() => setState("scanned"), 1300);
  };

  const layers = state === "fixed" ? cleanLayers : messyLayers;

  return (
    <div
      className="w-[340px] rounded-2xl overflow-hidden flex-shrink-0"
      style={{
        background: "rgba(8,8,18,0.97)",
        backdropFilter: "blur(24px) saturate(180%)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 0 0 1px rgba(79,142,247,0.1), 0 0 80px rgba(79,142,247,0.14), 0 0 160px rgba(139,92,246,0.07), 0 50px 120px rgba(0,0,0,0.8)",
      }}
    >
      {/* macOS title bar */}
      <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ background: "#FF5F57" }} />
          <div className="w-3 h-3 rounded-full" style={{ background: "#FFBD2E" }} />
          <div className="w-3 h-3 rounded-full" style={{ background: "#28CA41" }} />
        </div>
        <div className="flex-1 flex items-center justify-center gap-1.5">
          <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}>
            <Sparkles size={10} className="text-white" />
          </div>
          <span className="text-[13px] font-semibold text-white/90" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Cleaner Pro</span>
          <span className="text-[10px] text-white/25 ml-0.5">v2.1</span>
        </div>
      </div>

      <div className="p-4 space-y-2.5">
        {state === "idle" && (
          <StatusPill variant="blue" icon={<Search size={12} className="text-blue-400" />} text="Ready to scan your Figma file" />
        )}
        {state === "scanning" && (
          <StatusPill variant="violet" icon={<div className="w-3 h-3 rounded-full border-2 border-violet-400 border-t-transparent animate-spin" />} text="Scanning layers..." />
        )}
        {state === "scanned" && (
          <StatusPill variant="orange" icon={<AlertTriangle size={12} className="text-orange-400" />} text="27 issues found in your file" />
        )}
        {state === "fixed" && (
          <StatusPill variant="emerald" icon={<CheckCircle2 size={12} className="text-emerald-400" />} text="File is clean — 0 bad names" />
        )}

        {/* Health bar */}
        <div className="rounded-xl px-3 py-2.5 flex items-center justify-between" style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <span className="text-[11px] text-white/40" style={{ fontFamily: "'DM Sans', sans-serif" }}>File Health Score</span>
          <div className="flex items-center gap-2">
            <div className="w-20 h-1.5 rounded-full overflow-hidden bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: state === "fixed" ? "100%" : "22%",
                  background: state === "fixed" ? "linear-gradient(90deg, #10B981, #06B6D4)" : "linear-gradient(90deg, #EF4444, #F59E0B)",
                }}
              />
            </div>
            <span className="text-[11px] font-semibold tabular-nums" style={{ fontFamily: "'JetBrains Mono', monospace", color: state === "fixed" ? "#10B981" : "#F59E0B" }}>
              {state === "fixed" ? "100%" : "22%"}
            </span>
          </div>
        </div>

        {/* Layer list */}
        <div className="space-y-1">
          {layers.map((layer, i) => (
            <div key={`${state}-${i}`} className="flex items-center justify-between px-2.5 py-1.5 rounded-lg" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: state === "fixed" ? "#10B981" : (state === "scanned" ? "#F59E0B" : "rgba(255,255,255,0.2)") }} />
                <span className="text-[11px] truncate" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(255,255,255,0.5)" }}>
                  {layer.name}
                </span>
              </div>
              {"issue" in layer && state === "scanned" ? (
                <span className="text-[9px] px-1.5 py-0.5 rounded-md flex-shrink-0 ml-2" style={{ color: "rgba(251,146,60,0.8)", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", fontFamily: "'JetBrains Mono', monospace" }}>
                  {(layer as typeof messyLayers[0]).issue}
                </span>
              ) : state === "fixed" ? (
                <Check size={11} className="text-emerald-400 flex-shrink-0 ml-2" />
              ) : null}
            </div>
          ))}
        </div>

        {state === "idle" && (
          <PluginBtn onClick={handleScan} gradient="linear-gradient(135deg, #3B82F6, #8B5CF6)" glow="rgba(79,142,247,0.45)" icon={<Search size={12} />} label="Scan File" />
        )}
        {state === "scanning" && (
          <PluginBtn gradient="linear-gradient(135deg, #8B5CF6, #EC4899)" glow="rgba(139,92,246,0.4)" icon={<div className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" />} label="Scanning..." disabled />
        )}
        {state === "scanned" && (
          <PluginBtn onClick={() => setState("fixed")} gradient="linear-gradient(135deg, #F59E0B, #EF4444)" glow="rgba(245,158,11,0.45)" icon={<Zap size={12} />} label="Fix Everything — 1 Click" />
        )}
        {state === "fixed" && (
          <PluginBtn gradient="linear-gradient(135deg, #10B981, #06B6D4)" glow="rgba(16,185,129,0.45)" icon={<Download size={12} />} label="Export Client Report" />
        )}
      </div>
    </div>
  );
}

// ── Nav ───────────────────────────────────────────────────────────────────────

function Nav() {
  const [open, setOpen] = useState(false);
  const navLinks = ["Features", "How it Works", "Pricing", "FAQ", "Contact"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "rgba(9,9,15,0.82)", backdropFilter: "blur(20px) saturate(180%)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", boxShadow: "0 0 20px rgba(79,142,247,0.4)" }}>
            <Sparkles size={15} className="text-white" />
          </div>
          <span className="text-[17px] font-bold" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", background: "linear-gradient(135deg, #fff 30%, rgba(255,255,255,0.55))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Cleaner Pro
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="text-sm text-white/45 hover:text-white/85 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {l}
            </a>
          ))}
        </div>

        <a href="#contact" className="hidden md:inline-flex px-5 py-2 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.98]" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", boxShadow: "0 0 20px rgba(79,142,247,0.3)", fontFamily: "'DM Sans', sans-serif" }}>
          Get Cleaner Pro
        </a>

        <button className="md:hidden text-white/50 hover:text-white transition-colors" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-5 space-y-1" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="block py-2.5 text-sm text-white/55 hover:text-white transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }} onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
          <a href="#contact" className="w-full mt-3 py-3 rounded-xl text-sm font-semibold text-white inline-flex items-center justify-center" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}>
            Get Cleaner Pro
          </a>
        </div>
      )}
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[15%] w-[700px] h-[700px] rounded-full" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.18), transparent 65%)", filter: "blur(60px)" }} />
        <div className="absolute top-[30%] right-[10%] w-[550px] h-[550px] rounded-full" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.14), transparent 65%)", filter: "blur(60px)" }} />
        <div className="absolute bottom-[20%] left-[35%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(236,72,153,0.1), transparent 65%)", filter: "blur(60px)" }} />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 w-full py-20">
        <div className="flex items-center justify-between gap-12 lg:flex-row flex-col">
          <div className="flex-1 max-w-[580px]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.65)" }}>
              <Sparkles size={13} className="text-blue-400" />
              Professional Figma Cleanup Plugin
            </div>

            <h1 className="text-[58px] lg:text-[76px] font-extrabold leading-[1.02] tracking-tight mb-6" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              <span className="text-white">From Messy</span>
              <br />
              <span className="text-white">to Client-Ready.</span>
              <br />
              <span style={{ background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #EC4899 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                One Click.
              </span>
            </h1>

            <p className="text-[18px] leading-relaxed mb-8 max-w-[480px]" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.48)" }}>
              Stop wasting hours cleaning messy Figma files. Cleaner Pro scans your design files, automatically renames confusing layers, detects hidden objects, and prepares professional handoff-ready files in seconds.
            </p>

            <div className="space-y-2.5 mb-10">
              {["Scan messy Figma files in seconds", "Rename hundreds of layers automatically", "Export beautiful client-ready reports"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.28)" }}>
                    <Check size={11} className="text-blue-400" />
                  </div>
                  <span className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.52)" }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <a href="#contact" className="px-7 py-3.5 rounded-xl text-base font-semibold text-white flex items-center gap-2 transition-opacity hover:opacity-90 active:scale-[0.98]" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", boxShadow: "0 0 36px rgba(79,142,247,0.42)", fontFamily: "'DM Sans', sans-serif" }}>
                Get Cleaner Pro
                <ArrowRight size={16} />
              </a>
              <a href="#how-it-works" className="px-7 py-3.5 rounded-xl text-base font-semibold flex items-center gap-2 transition-colors hover:bg-white/[0.07]" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans', sans-serif" }}>
                Watch Demo
              </a>
            </div>
          </div>

          <div className="flex-shrink-0 relative">
            <div className="absolute inset-[-30px] rounded-3xl pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(79,142,247,0.22), transparent 65%)", filter: "blur(40px)" }} />
            <PluginWindow />
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Logo bar ──────────────────────────────────────────────────────────────────

function LogoBar() {
  return (
    <section className="py-16" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <p className="text-center text-xs mb-9 uppercase tracking-widest" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.25)" }}>
          Trusted by Freelancers, Product Designers &amp; Creative Teams
        </p>
        <div className="flex items-center justify-center gap-10 flex-wrap">
          {logos.map((logo) => (
            <span key={logo} className="text-xl font-bold tracking-tight opacity-[0.18] hover:opacity-35 transition-opacity cursor-default" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: "#fff" }}>
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Problem ───────────────────────────────────────────────────────────────────

function Problem() {
  return (
    <section id="features" className="py-28">
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-center text-[44px] lg:text-[52px] font-bold text-white mb-14" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Still Cleaning Figma Files Manually?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p) => {
            const c = colors[p.color];
            const Icon = p.icon;
            return (
              <div key={p.title} className="rounded-2xl p-6 flex flex-col gap-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.bg} ${c.border} border`}>
                  <Icon size={18} className={c.text} />
                </div>
                <h3 className="text-lg font-semibold text-white" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{p.title}</h3>
                {p.isList ? (
                  <div className="space-y-1.5">
                    {p.items.map((item) => (
                      <div key={item} className="px-2.5 py-1.5 rounded-lg text-[11px]" style={{ fontFamily: "'JetBrains Mono', monospace", background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.38)", border: "1px solid rgba(255,255,255,0.06)" }}>
                        {item}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.43)" }}>
                    {p.items[0]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <p className="text-center mt-12 text-base font-semibold" style={{ fontFamily: "'DM Sans', sans-serif", background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Cleaner Pro fixes everything in one scan.
        </p>
      </div>
    </section>
  );
}

// ── Features ──────────────────────────────────────────────────────────────────

function Features() {
  return (
    <section className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-center text-[44px] lg:text-[52px] font-bold text-white mb-4" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Everything You Need For{" "}
          <span style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Perfect Figma Files
          </span>
        </h2>
        <p className="text-center text-base mb-14" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.38)" }}>
          Six powerful tools. One plugin.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => {
            const c = colors[f.color];
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-2xl p-6 flex flex-col gap-4 transition-all hover:border-white/20 cursor-pointer" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.bg} ${c.border} border`}>
                  <Icon size={20} className={c.text} />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-white mb-1.5" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.43)" }}>{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Before / After ────────────────────────────────────────────────────────────

function LayerPanel({ variant }: { variant: "before" | "after" }) {
  const isBefore = variant === "before";
  const borderColor = isBefore ? "rgba(249,115,22,0.2)" : "rgba(16,185,129,0.2)";
  const headerBg = isBefore ? "rgba(249,115,22,0.06)" : "rgba(16,185,129,0.06)";
  const headerBorder = isBefore ? "rgba(249,115,22,0.15)" : "rgba(16,185,129,0.15)";
  const dotColor = isBefore ? "#F59E0B" : "#10B981";
  const layers = isBefore ? messyLayers : cleanLayers;

  return (
    <div className="flex-1 rounded-2xl overflow-hidden min-w-0" style={{ background: "rgba(8,8,18,0.95)", border: `1px solid ${borderColor}`, boxShadow: isBefore ? "0 0 40px rgba(249,115,22,0.06)" : "0 0 40px rgba(16,185,129,0.06)" }}>
      <div className="px-4 py-3 flex items-center justify-between" style={{ background: headerBg, borderBottom: `1px solid ${headerBorder}` }}>
        <div className="flex items-center gap-2">
          {isBefore ? <AlertTriangle size={13} className="text-orange-400" /> : <CheckCircle2 size={13} className="text-emerald-400" />}
          <span className={`text-xs font-semibold ${isBefore ? "text-orange-300" : "text-emerald-300"}`} style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {isBefore ? "Before — 27 Bad Names" : "After — File is Clean"}
          </span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: isBefore ? "rgba(249,115,22,0.15)" : "rgba(16,185,129,0.15)", color: isBefore ? "#FB923C" : "#34D399", fontFamily: "'JetBrains Mono', monospace" }}>
          {isBefore ? "22%" : "100%"}
        </span>
      </div>
      <div className="p-3 space-y-1.5">
        {layers.map((layer, i) => (
          <div key={i} className="flex items-center justify-between px-3 py-1.5 rounded-lg" style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: dotColor }} />
              <span className="text-[11px] truncate" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(255,255,255,0.52)" }}>{layer.name}</span>
            </div>
            {"issue" in layer ? (
              <span className="text-[9px] px-1.5 py-0.5 rounded-md flex-shrink-0 ml-1.5" style={{ color: "rgba(251,146,60,0.8)", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", fontFamily: "'JetBrains Mono', monospace" }}>
                {(layer as typeof messyLayers[0]).issue}
              </span>
            ) : (
              <Check size={11} className="text-emerald-400 flex-shrink-0 ml-1.5" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function BeforeAfter() {
  return (
    <section className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex items-stretch gap-3">
            <LayerPanel variant="before" />
            <div className="flex-shrink-0 flex items-center">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", boxShadow: "0 0 30px rgba(79,142,247,0.5)" }}>
                <ArrowRight size={16} className="text-white" />
              </div>
            </div>
            <LayerPanel variant="after" />
          </div>

          <div>
            <h2 className="text-[42px] font-bold text-white mb-5 leading-tight" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Watch Cleaner Pro{" "}
              <span style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Transform Your File
              </span>
            </h2>
            <p className="text-lg mb-7" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)" }}>
              From chaos to clean in seconds.
            </p>
            <div className="space-y-3.5">
              {["Scan once.", "Fix everything automatically.", "Deliver a client-ready Figma project without spending hours manually renaming layers."].map((t) => (
                <div key={t} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.28)" }}>
                    <Check size={11} className="text-blue-400" />
                  </div>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.52)" }}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Auto Renaming ─────────────────────────────────────────────────────────────

function AutoRenaming() {
  const renames = [
    { old: "Rectangle 201", next: "Card / Pricing" },
    { old: "Frame 45", next: "Nav / Desktop" },
    { old: "Group 18", next: "Section / Hero" },
    { old: "Text 32", next: "Heading / Display" },
    { old: "Ellipse 7", next: "Avatar / User" },
    { old: "Rectangle 88", next: "Button / Primary" },
  ];

  return (
    <section className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[42px] font-bold text-white mb-5 leading-tight" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Rename Hundreds of Layers{" "}
              <span style={{ background: "linear-gradient(135deg, #8B5CF6, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Automatically
              </span>
            </h2>
            <p className="text-lg leading-relaxed mb-7" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)" }}>
              Forget manually renaming Rectangle 201, Frame 45, Group 18, or Text 32. Cleaner Pro intelligently organizes your files so every teammate and client understands your project instantly.
            </p>
            <div className="space-y-2.5">
              {["Focus on designing, not organizing", "Deliver professional handoffs every time", "Save hours every week automatically"].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <Check size={14} className="text-violet-400 flex-shrink-0" />
                  <span className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.52)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(8,8,18,0.95)", border: "1px solid rgba(139,92,246,0.2)", boxShadow: "0 0 60px rgba(139,92,246,0.09)" }}>
            <div className="px-4 py-3 flex items-center gap-2" style={{ background: "rgba(139,92,246,0.06)", borderBottom: "1px solid rgba(139,92,246,0.15)" }}>
              <Layers size={13} className="text-violet-400" />
              <span className="text-xs font-semibold text-violet-300" style={{ fontFamily: "'DM Sans', sans-serif" }}>Smart Layer Renaming — 6 layers renamed</span>
            </div>
            <div className="p-4 space-y-2">
              {renames.map((r, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-lg" style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <span className="text-[11px] flex-1 line-through" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(255,255,255,0.22)" }}>{r.old}</span>
                  <ArrowRight size={11} className="text-violet-500/50 flex-shrink-0" />
                  <span className="text-[11px] flex-1 text-right" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(196,181,253,0.8)" }}>{r.next}</span>
                  <Check size={11} className="text-emerald-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Why Designers ─────────────────────────────────────────────────────────────

function WhyDesigners() {
  const cards = [
    { emoji: "⏱", title: "Save Hours Every Week", desc: "Stop spending valuable time cleaning files. Let Cleaner Pro handle it automatically in seconds." },
    { emoji: "🎯", title: "Professional Client Handoff", desc: "Deliver beautifully organized files your clients will appreciate and immediately understand." },
    { emoji: "✨", title: "Stress-Free Workflow", desc: "Focus on designing instead of organizing. Clean files means a clear mind and better design output." },
  ];

  return (
    <section className="py-28 relative overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.09), transparent 65%)", filter: "blur(50px)" }} />
      <div className="max-w-[1280px] mx-auto px-6 relative">
        <h2 className="text-center text-[44px] lg:text-[52px] font-bold text-white mb-14" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Why Designers Love Cleaner Pro
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((c) => (
            <div key={c.title} className="rounded-2xl p-8 text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}>
              <div className="text-4xl mb-5">{c.emoji}</div>
              <h3 className="text-xl font-semibold text-white mb-3" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{c.title}</h3>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.43)" }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-center text-[44px] lg:text-[52px] font-bold text-white mb-14" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          <div className="absolute top-9 left-[12%] right-[12%] h-px hidden lg:block" style={{ background: "linear-gradient(90deg, transparent, rgba(79,142,247,0.25), rgba(139,92,246,0.25), transparent)" }} />
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl p-6 flex flex-col items-center text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 relative z-10" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12))", border: "1px solid rgba(79,142,247,0.28)" }}>
                <span className="text-lg font-bold" style={{ fontFamily: "'JetBrains Mono', monospace", background: "linear-gradient(135deg, #3B82F6, #8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {s.n}
                </span>
              </div>
              <h3 className="text-[17px] font-semibold text-white mb-2" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.43)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ───────────────────────────────────────────────────────────────────

function Pricing() {
  return (
    <section id="pricing" className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-center text-[44px] lg:text-[52px] font-bold text-white mb-3" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Simple Pricing
        </h2>
        <p className="text-center text-base mb-14" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.38)" }}>
          One-time purchase or flexible subscription. No hidden fees.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[960px] mx-auto">
          {pricing.map((plan) => (
            <div key={plan.name} className="rounded-2xl p-7 flex flex-col relative" style={{ background: plan.highlight ? "rgba(59,130,246,0.05)" : "rgba(255,255,255,0.03)", border: plan.highlight ? "1px solid rgba(79,142,247,0.35)" : "1px solid rgba(255,255,255,0.07)", boxShadow: plan.highlight ? "0 0 70px rgba(79,142,247,0.1)" : "none", backdropFilter: "blur(12px)" }}>
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-white whitespace-nowrap" style={{ background: plan.highlight ? "linear-gradient(135deg, #3B82F6, #8B5CF6)" : "rgba(255,255,255,0.1)", border: plan.highlight ? "none" : "1px solid rgba(255,255,255,0.14)", fontFamily: "'DM Sans', sans-serif" }}>
                  {plan.badge}
                </div>
              )}
              <div className="mb-6">
                <p className="text-sm font-medium mb-2" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)" }}>{plan.name}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-[52px] font-bold text-white leading-none" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{plan.price}</span>
                  <span className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.38)" }}>{plan.period}</span>
                </div>
                <p className="text-sm mt-1.5" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.32)" }}>{plan.tag}</p>
              </div>
              <div className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: plan.highlight ? "rgba(59,130,246,0.18)" : "rgba(255,255,255,0.06)", border: plan.highlight ? "1px solid rgba(59,130,246,0.38)" : "1px solid rgba(255,255,255,0.1)" }}>
                      <Check size={10} className={plan.highlight ? "text-blue-400" : "text-white/45"} />
                    </div>
                    <span className="text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.58)" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.98]" style={{ background: plan.highlight ? "linear-gradient(135deg, #3B82F6, #8B5CF6)" : "rgba(255,255,255,0.06)", border: plan.highlight ? "none" : "1px solid rgba(255,255,255,0.12)", boxShadow: plan.highlight ? "0 0 24px rgba(79,142,247,0.35)" : "none", fontFamily: "'DM Sans', sans-serif" }}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────

function Testimonials() {
  return (
    <section className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl p-7 flex flex-col gap-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)" }}>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed flex-1" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.62)" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>{t.name}</p>
                  <p className="text-xs" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.32)" }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ ───────────────────────────────────────────────────────────────────────

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[720px] mx-auto px-6">
        <h2 className="text-center text-[44px] lg:text-[52px] font-bold text-white mb-14" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          FAQ
        </h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${open === i ? "rgba(79,142,247,0.25)" : "rgba(255,255,255,0.07)"}`, transition: "border-color 0.2s" }}>
              <button className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left" onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-sm font-semibold text-white/75 hover:text-white/90 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>{faq.q}</span>
                <ChevronDown size={15} className="text-white/30 flex-shrink-0 transition-transform duration-200" style={{ transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }} />
              </button>
              {open === i && (
                <p className="px-5 pb-4 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.43)" }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <section id="contact" className="py-28 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-[44px] lg:text-[52px] font-bold text-white mb-4" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Need Help?
        </h2>
        <p className="text-base mb-7" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.4)" }}>
          We are here to help. Reach out anytime.
        </p>
        <a
          href="mailto:cleanerprostudio@gmail.com"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-colors hover:bg-white/[0.08]"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.65)", fontFamily: "'DM Sans', sans-serif" }}
        >
          cleanerprostudio@gmail.com
        </a>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  const footerLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="py-12" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #3B82F6, #8B5CF6)" }}>
              <Sparkles size={13} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Cleaner Pro</p>
              <p className="text-[11px]" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.28)" }}>Professional Figma File Cleanup</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((l) => (
              <a key={l.label} href={l.href} className="text-xs hover:text-white/65 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.32)" }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-xs" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.22)" }}>
            &copy; 2026 Cleaner Pro Studio. All rights reserved.
          </p>
          <p className="text-xs" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.22)" }}>
            cleanerprostudio@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#09090F", color: "#F0F4FF" }}>
      <Nav />
      <Hero />
      <LogoBar />
      <Problem />
      <Features />
      <BeforeAfter />
      <AutoRenaming />
      <WhyDesigners />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
