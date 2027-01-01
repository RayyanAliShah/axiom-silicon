import { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, Cpu, Zap, Shield, Globe, ChevronDown } from "lucide-react";

/* ═══════════════════════════════════════════
   AXIOM SILICON — Brutalist Editorial Site
   ═══════════════════════════════════════════ */

const specs = [
  "4nm Process", "380B Transistors", "900 TFLOPS FP16",
  "192GB HBM3e", "5.2 TB/s Bandwidth", "700W TDP",
  "PCIe Gen 6", "NVLink 5.0", "Unified Memory Architecture"
];

const benchmarks = [
  { label: "LLM Training", value: "4.2x", sub: "faster than prev. gen", pct: 92 },
  { label: "Inference Throughput", value: "11.7k", sub: "tokens/sec @ FP8", pct: 87 },
  { label: "Power Efficiency", value: "3.1x", sub: "perf-per-watt improvement", pct: 78 },
  { label: "Memory Bandwidth", value: "5.2", sub: "TB/s sustained", pct: 95 },
];

const features = [
  { num: "01", title: "Neural Engine X", desc: "Purpose-built tensor cores optimized for transformer architectures. Native support for sparse attention, mixture-of-experts, and dynamic batching." },
  { num: "02", title: "Unified Memory", desc: "192GB HBM3e with coherent access across all compute units. No more memory walls — run 400B parameter models on a single chip." },
  { num: "03", title: "Deterministic Compute", desc: "Bit-exact reproducibility across runs. Critical for safety-critical AI deployments in automotive, aerospace, and medical imaging." },
  { num: "04", title: "Open Interconnect", desc: "NVLink 5.0 compatible with full PCIe Gen 6 support. Scale from single-chip workstations to 100,000-node supercomputers." },
  { num: "05", title: "Secure Enclave", desc: "Hardware-level model encryption and attestation. Your weights never leave the secure boundary — even during inference." },
  { num: "06", title: "Carbon Aware", desc: "Dynamic power scaling that responds to grid carbon intensity. Meet your sustainability targets without sacrificing throughput." },
];

// Invented names: Axiom is a concept, so it has no real customers.
const partners = ["Northbeam Labs", "Halden", "Ostra Research", "Kestrel", "Mirrorlake", "Tavus Bio", "Orrery", "Field & Ion"];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Azeret+Mono:wght@300;400;500;600;700&display=swap');

:root {
  --black: #0A0A0A;
  --white: #E8E4DC;
  --cream: #F0EDE6;
  --gray: #888680;
  --gray-dark: #3A3936;
  --gray-darker: #1A1918;
  --lime: #C8FF00;
  --lime-dark: #9ECC00;
  --font-display: 'Syne', sans-serif;
  --font-mono: 'Azeret Mono', monospace;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  background: var(--black);
  color: var(--white);
  font-family: var(--font-mono);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

::selection { background: var(--lime); color: var(--black); }
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--black); }
::-webkit-scrollbar-thumb { background: var(--lime); }

/* ─── GRAIN OVERLAY ─── */
.grain {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 9999; opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
}

/* ─── ANIMATIONS ─── */
@keyframes clipIn {
  from { clip-path: inset(100% 0 0 0); }
  to { clip-path: inset(0 0 0 0); }
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slideIn {
  from { opacity: 0; transform: translateX(-60px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes ticker {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes barGrow {
  from { width: 0; }
  to { width: var(--target-w); }
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
@keyframes lineExpand {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.clip-in { animation: clipIn 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
.fade-up { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
.slide-in { animation: slideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
.d1 { animation-delay: 0.1s; } .d2 { animation-delay: 0.2s; }
.d3 { animation-delay: 0.3s; } .d4 { animation-delay: 0.4s; }
.d5 { animation-delay: 0.5s; } .d6 { animation-delay: 0.6s; }
.d7 { animation-delay: 0.7s; } .d8 { animation-delay: 0.8s; }

/* ─── NAV ─── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 40px;
  background: rgba(10,10,10,0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--gray-dark);
}
.nav-brand {
  font-family: var(--font-display);
  font-size: 20px; font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--white);
  display: flex; align-items: center; gap: 10px;
}
.nav-dot {
  width: 8px; height: 8px; background: var(--lime);
  display: inline-block;
}
.nav-links {
  display: flex; gap: 32px; list-style: none;
}
.nav-links li {
  font-family: var(--font-mono); font-size: 12px;
  font-weight: 500; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--gray);
  cursor: pointer; transition: color 0.2s;
  position: relative;
}
.nav-links li:hover { color: var(--lime); }
.nav-links li::after {
  content: ''; position: absolute; bottom: -4px; left: 0;
  width: 0; height: 1px; background: var(--lime);
  transition: width 0.3s;
}
.nav-links li:hover::after { width: 100%; }
.nav-cta {
  font-family: var(--font-mono); font-size: 12px;
  font-weight: 600; letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 10px 24px;
  background: var(--lime); color: var(--black);
  border: none; cursor: pointer;
  transition: all 0.2s;
}
.nav-cta:hover { background: var(--white); }
.nav-menu-btn {
  display: none; background: none; border: none;
  color: var(--white); cursor: pointer;
}

/* ─── HERO ─── */
.hero {
  min-height: 100vh;
  display: flex; flex-direction: column;
  justify-content: flex-end;
  padding: 120px 40px 60px;
  position: relative;
  border-bottom: 1px solid var(--gray-dark);
}
.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: end;
}
.hero-num {
  font-family: var(--font-mono); font-size: 12px;
  color: var(--gray); letter-spacing: 0.1em;
  text-transform: uppercase; margin-bottom: 20px;
}
.hero-h1 {
  font-family: var(--font-display);
  font-size: clamp(52px, 8vw, 120px);
  font-weight: 800; line-height: 0.92;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  color: var(--white);
}
.hero-h1 .accent { color: var(--lime); }
.hero-h1 .outline {
  -webkit-text-stroke: 1.5px var(--white);
  color: transparent;
}
.hero-right {
  display: flex; flex-direction: column;
  justify-content: flex-end;
  gap: 32px;
  padding-bottom: 10px;
}
.hero-desc {
  font-family: var(--font-mono); font-size: 14px;
  line-height: 1.8; color: var(--gray);
  max-width: 420px; font-weight: 400;
}
.hero-cta-row { display: flex; gap: 16px; align-items: center; }
.cta-primary {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 16px 32px;
  background: var(--lime); color: var(--black);
  border: none;
  font-family: var(--font-mono); font-size: 13px;
  font-weight: 700; letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer; transition: all 0.2s;
}
.cta-primary:hover { background: var(--white); }
.cta-secondary {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 16px 32px;
  background: transparent; color: var(--white);
  border: 1px solid var(--gray-dark);
  font-family: var(--font-mono); font-size: 13px;
  font-weight: 500; letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer; transition: all 0.2s;
}
.cta-secondary:hover { border-color: var(--white); }
.hero-meta {
  display: flex; gap: 48px;
  padding-top: 40px; margin-top: 40px;
  border-top: 1px solid var(--gray-dark);
}
.hero-meta-item {}
.hero-meta-val {
  font-family: var(--font-display); font-size: 36px;
  font-weight: 800; color: var(--lime);
  letter-spacing: -0.02em;
}
.hero-meta-label {
  font-family: var(--font-mono); font-size: 11px;
  color: var(--gray); text-transform: uppercase;
  letter-spacing: 0.08em; margin-top: 4px;
}
.hero-scroll {
  position: absolute;
  right: 40px; bottom: 60px;
  display: flex; flex-direction: column;
  align-items: center; gap: 8px;
}
.hero-scroll-text {
  font-family: var(--font-mono); font-size: 10px;
  text-transform: uppercase; letter-spacing: 0.15em;
  color: var(--gray);
  writing-mode: vertical-rl;
}
.hero-scroll-line {
  width: 1px; height: 60px;
  background: linear-gradient(to bottom, var(--lime), transparent);
}

/* ─── TICKER ─── */
.ticker {
  overflow: hidden;
  border-bottom: 1px solid var(--gray-dark);
  padding: 16px 0;
  background: var(--gray-darker);
}
.ticker-track {
  display: flex; width: max-content;
  animation: ticker 25s linear infinite;
}
.ticker-item {
  font-family: var(--font-mono); font-size: 13px;
  font-weight: 600; letter-spacing: 0.08em;
  text-transform: uppercase; color: var(--lime);
  white-space: nowrap; padding: 0 32px;
  display: flex; align-items: center; gap: 16px;
}
.ticker-sep {
  width: 4px; height: 4px; background: var(--gray);
  display: inline-block; flex-shrink: 0;
}

/* ─── SECTION UTIL ─── */
.section {
  padding: 100px 40px;
  border-bottom: 1px solid var(--gray-dark);
  position: relative;
}
.section-num {
  font-family: var(--font-mono); font-size: 11px;
  color: var(--gray-dark); letter-spacing: 0.1em;
  text-transform: uppercase; margin-bottom: 40px;
  display: flex; align-items: center; gap: 12px;
}
.section-num::after {
  content: ''; flex: 1; height: 1px;
  background: var(--gray-dark);
}
.section-heading {
  font-family: var(--font-display);
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 800; line-height: 1;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  margin-bottom: 20px;
}
.section-heading .accent { color: var(--lime); }
.section-sub {
  font-family: var(--font-mono); font-size: 14px;
  line-height: 1.8; color: var(--gray);
  max-width: 560px;
}

/* ─── ABOUT / MISSION ─── */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 80px;
  margin-top: 60px;
}
.about-left {}
.about-quote {
  font-family: var(--font-display);
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 700; line-height: 1.3;
  color: var(--white);
  letter-spacing: -0.01em;
  margin-bottom: 24px;
}
.about-quote .accent { color: var(--lime); }
.about-attr {
  font-family: var(--font-mono); font-size: 12px;
  color: var(--gray); text-transform: uppercase;
  letter-spacing: 0.06em;
}
.about-right {
  display: flex; flex-direction: column; gap: 32px;
}
.about-p {
  font-family: var(--font-mono); font-size: 14px;
  line-height: 1.9; color: var(--gray);
}
.about-stats {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 0;
  border: 1px solid var(--gray-dark);
  margin-top: 20px;
}
.about-stat {
  padding: 28px 24px;
  border-right: 1px solid var(--gray-dark);
}
.about-stat:last-child { border-right: none; }
.about-stat-val {
  font-family: var(--font-display); font-size: 32px;
  font-weight: 800; color: var(--lime);
  letter-spacing: -0.02em;
}
.about-stat-label {
  font-family: var(--font-mono); font-size: 11px;
  color: var(--gray); text-transform: uppercase;
  letter-spacing: 0.08em; margin-top: 6px;
}

/* ─── PRODUCT ─── */
.product-hero {
  display: flex; align-items: center; justify-content: center;
  padding: 60px 0;
  position: relative;
}
.chip-container {
  width: 340px; height: 340px;
  border: 1px solid var(--gray-dark);
  display: flex; align-items: center; justify-content: center;
  position: relative;
}
.chip-inner {
  width: 200px; height: 200px;
  border: 2px solid var(--lime);
  display: flex; align-items: center; justify-content: center;
  position: relative;
}
.chip-inner::before, .chip-inner::after {
  content: ''; position: absolute;
  background: var(--lime);
}
.chip-inner::before { width: 120%; height: 1px; }
.chip-inner::after { width: 1px; height: 120%; }
.chip-label {
  font-family: var(--font-display); font-size: 28px;
  font-weight: 800; color: var(--lime);
  letter-spacing: 0.1em;
}
.chip-pin {
  position: absolute; width: 2px; height: 20px;
  background: var(--gray-dark);
}
.chip-pin.top { top: -20px; }
.chip-pin.bottom { bottom: -20px; }
.chip-pin.left { left: -20px; width: 20px; height: 2px; }
.chip-pin.right { right: -20px; width: 20px; height: 2px; }
.chip-specs {
  position: absolute;
  font-family: var(--font-mono); font-size: 10px;
  color: var(--gray); text-transform: uppercase;
  letter-spacing: 0.08em;
}
.chip-specs.tl { top: 8px; left: 8px; }
.chip-specs.tr { top: 8px; right: 8px; text-align: right; }
.chip-specs.bl { bottom: 8px; left: 8px; }
.chip-specs.br { bottom: 8px; right: 8px; text-align: right; }

.product-name-row {
  display: flex; align-items: center; justify-content: center;
  gap: 24px; margin-top: 40px;
}
.product-tag {
  font-family: var(--font-mono); font-size: 11px;
  text-transform: uppercase; letter-spacing: 0.1em;
  padding: 6px 16px; border: 1px solid var(--gray-dark);
  color: var(--gray);
}
.product-tag.active { border-color: var(--lime); color: var(--lime); }

/* ─── BENCHMARKS ─── */
.bench-list {
  display: flex; flex-direction: column;
  gap: 0; margin-top: 60px;
}
.bench-item {
  display: grid;
  grid-template-columns: 200px 120px 1fr 200px;
  align-items: center;
  gap: 24px;
  padding: 28px 0;
  border-bottom: 1px solid var(--gray-dark);
}
.bench-item:first-child { border-top: 1px solid var(--gray-dark); }
.bench-label {
  font-family: var(--font-mono); font-size: 13px;
  font-weight: 600; text-transform: uppercase;
  letter-spacing: 0.04em; color: var(--white);
}
.bench-value {
  font-family: var(--font-display); font-size: 36px;
  font-weight: 800; color: var(--lime);
  letter-spacing: -0.02em;
}
.bench-bar-wrap {
  height: 4px; background: var(--gray-darker);
  position: relative;
}
.bench-bar {
  height: 100%; background: var(--lime);
  animation: barGrow 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: 0.3s;
}
.bench-sub {
  font-family: var(--font-mono); font-size: 11px;
  color: var(--gray); text-align: right;
}

/* ─── FEATURES ─── */
.feat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  margin-top: 60px;
  border: 1px solid var(--gray-dark);
}
.feat-card {
  padding: 40px 36px;
  border-right: 1px solid var(--gray-dark);
  border-bottom: 1px solid var(--gray-dark);
  transition: background 0.3s;
  cursor: default;
}
.feat-card:nth-child(2n) { border-right: none; }
.feat-card:nth-child(n+5) { border-bottom: none; }
.feat-card:hover { background: var(--gray-darker); }
.feat-num {
  font-family: var(--font-mono); font-size: 11px;
  color: var(--lime); letter-spacing: 0.1em;
  margin-bottom: 20px;
}
.feat-title {
  font-family: var(--font-display); font-size: 22px;
  font-weight: 800; text-transform: uppercase;
  letter-spacing: -0.01em;
  color: var(--white); margin-bottom: 14px;
}
.feat-desc {
  font-family: var(--font-mono); font-size: 13px;
  line-height: 1.8; color: var(--gray);
}

/* ─── PARTNERS ─── */
.partners-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  margin-top: 60px;
  border: 1px solid var(--gray-dark);
}
.partner-cell {
  padding: 36px 24px;
  border-right: 1px solid var(--gray-dark);
  border-bottom: 1px solid var(--gray-dark);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-mono); font-size: 13px;
  font-weight: 600; letter-spacing: 0.04em;
  text-transform: uppercase; color: var(--gray);
  transition: all 0.3s;
}
.partner-cell:nth-child(4n) { border-right: none; }
.partner-cell:nth-child(n+5) { border-bottom: none; }
.partner-cell:hover { color: var(--lime); background: var(--gray-darker); }

/* ─── CTA ─── */
.cta-section {
  padding: 120px 40px;
  text-align: center;
  position: relative;
  border-bottom: 1px solid var(--gray-dark);
}
.cta-heading {
  font-family: var(--font-display);
  font-size: clamp(40px, 6vw, 80px);
  font-weight: 800; line-height: 1;
  text-transform: uppercase;
  letter-spacing: -0.03em;
  margin-bottom: 24px;
}
.cta-heading .accent { color: var(--lime); }
.cta-sub {
  font-family: var(--font-mono); font-size: 14px;
  line-height: 1.8; color: var(--gray);
  max-width: 500px; margin: 0 auto 40px;
}
.cta-row { display: flex; gap: 16px; justify-content: center; }
.cursor-blink {
  display: inline-block; width: 2px; height: 0.9em;
  background: var(--lime); margin-left: 4px;
  animation: blink 1s step-end infinite;
  vertical-align: text-bottom;
}

/* ─── FOOTER ─── */
.footer {
  padding: 40px;
  display: flex; align-items: center;
  justify-content: space-between;
  flex-wrap: wrap; gap: 16px;
}
.footer-left {
  font-family: var(--font-mono); font-size: 12px;
  color: var(--gray-dark);
}
.footer-links {
  display: flex; gap: 24px; list-style: none;
}
.footer-links li {
  font-family: var(--font-mono); font-size: 11px;
  color: var(--gray); text-transform: uppercase;
  letter-spacing: 0.06em; cursor: pointer;
  transition: color 0.2s;
}
.footer-links li:hover { color: var(--lime); }
.footer-brand {
  font-family: var(--font-display); font-size: 14px;
  font-weight: 800; letter-spacing: 0.15em;
  text-transform: uppercase; color: var(--gray-dark);
}

/* ─── MOBILE NAV OVERLAY ─── */
.mobile-nav {
  position: fixed; inset: 0; z-index: 200;
  background: var(--black);
  display: flex; flex-direction: column;
  padding: 80px 40px 40px;
}
.mobile-nav-close {
  position: absolute; top: 20px; right: 40px;
  background: none; border: none; color: var(--white);
  cursor: pointer;
}
.mobile-nav-links {
  display: flex; flex-direction: column; gap: 24px;
  list-style: none;
}
.mobile-nav-links li {
  font-family: var(--font-display); font-size: 36px;
  font-weight: 800; text-transform: uppercase;
  letter-spacing: -0.01em; color: var(--white);
  cursor: pointer; transition: color 0.2s;
}
.mobile-nav-links li:hover { color: var(--lime); }

/* ─── RESPONSIVE ─── */
@media (max-width: 1024px) {
  .hero-grid { grid-template-columns: 1fr; gap: 40px; }
  .hero-right { padding-bottom: 0; }
  .hero-scroll { display: none; }
  .about-grid { grid-template-columns: 1fr; gap: 40px; }
  .bench-item { grid-template-columns: 1fr 1fr; gap: 12px; }
  .bench-bar-wrap { display: none; }
  .bench-sub { text-align: left; }
  .feat-grid { grid-template-columns: 1fr; }
  .feat-card { border-right: none !important; }
  .feat-card:nth-child(n+5) { border-bottom: 1px solid var(--gray-dark); }
  .feat-card:last-child { border-bottom: none; }
  .partners-grid { grid-template-columns: repeat(2, 1fr); }
  .partner-cell:nth-child(2n) { border-right: none; }
  .partner-cell:nth-child(4n) { border-right: none; }
  .partner-cell:nth-child(n+5) { border-bottom: 1px solid var(--gray-dark); }
  .partner-cell:nth-child(n+7) { border-bottom: none; }
}
@media (max-width: 768px) {
  .nav { padding: 16px 20px; }
  .nav-links { display: none; }
  .nav-cta { display: none; }
  .nav-menu-btn { display: block; }
  .hero { padding: 100px 20px 40px; }
  .hero-meta { flex-wrap: wrap; gap: 24px; }
  .section { padding: 60px 20px; }
  .about-stats { grid-template-columns: 1fr; }
  .about-stat { border-right: none !important; border-bottom: 1px solid var(--gray-dark); }
  .about-stat:last-child { border-bottom: none; }
  .chip-container { width: 260px; height: 260px; }
  .chip-inner { width: 150px; height: 150px; }
  .bench-item { grid-template-columns: 1fr; gap: 8px; }
  .partners-grid { grid-template-columns: 1fr 1fr; }
  .cta-section { padding: 80px 20px; }
  .cta-row { flex-direction: column; align-items: center; }
  .footer { padding: 24px 20px; }
}
@media (max-width: 520px) {
  .hero-grid, .about-grid, .feat-grid { grid-template-columns: minmax(0, 1fr); }
  .feat-card { padding: 32px 24px; }
  .cta-heading { font-size: clamp(22px, 7.2vw, 40px); }
  .product-name-row { flex-wrap: wrap; gap: 12px; }
  .hero-h1 { font-size: clamp(36px, 12vw, 52px); }
  .section-heading { font-size: clamp(20px, 6.4vw, 32px); }
  .hero-cta-row { flex-direction: column; align-items: stretch; }
  .hero-cta-row button { justify-content: center; }
}
`;

export default function AxiomSite() {
  const [mobileNav, setMobileNav] = useState(false);

  const scrollTo = (id) => {
    setMobileNav(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{css}</style>
      <div className="grain" />

      {/* ═══ NAV ═══ */}
      <nav className="nav">
        <div className="nav-brand">
          <span className="nav-dot" />
          AXIOM
        </div>
        <ul className="nav-links">
          <li onClick={() => scrollTo("about")}>About</li>
          <li onClick={() => scrollTo("product")}>Product</li>
          <li onClick={() => scrollTo("benchmarks")}>Performance</li>
          <li onClick={() => scrollTo("features")}>Technology</li>
          <li onClick={() => scrollTo("partners")}>Partners</li>
        </ul>
        <button className="nav-cta" onClick={() => scrollTo("cta")}>Request Access</button>
        <button className="nav-menu-btn" onClick={() => setMobileNav(true)}>
          <Menu size={24} />
        </button>
      </nav>

      {/* ═══ MOBILE NAV ═══ */}
      {mobileNav && (
        <div className="mobile-nav">
          <button className="mobile-nav-close" onClick={() => setMobileNav(false)}>
            <X size={28} />
          </button>
          <ul className="mobile-nav-links">
            <li onClick={() => scrollTo("about")}>About</li>
            <li onClick={() => scrollTo("product")}>Product</li>
            <li onClick={() => scrollTo("benchmarks")}>Performance</li>
            <li onClick={() => scrollTo("features")}>Technology</li>
            <li onClick={() => scrollTo("partners")}>Partners</li>
            <li onClick={() => scrollTo("cta")} style={{ color: "var(--lime)" }}>Request Access</li>
          </ul>
        </div>
      )}

      {/* ═══ HERO ═══ */}
      <section className="hero" id="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-num fade-up">( 001 ) — Silicon for the age of intelligence</div>
            <h1 className="hero-h1 clip-in">
              THE <span className="accent">CHIP</span><br />
              THAT <span className="outline">THINKS</span>
            </h1>
          </div>
          <div className="hero-right">
            <p className="hero-desc fade-up d3">
              Axiom A100X is the world's most advanced AI accelerator. Purpose-built for training
              and inference at datacenter scale. 380 billion transistors. One architecture. Zero compromise.
            </p>
            <div className="hero-cta-row fade-up d4">
              <button className="cta-primary" onClick={() => scrollTo("product")}>
                Explore A100X <ArrowRight size={16} />
              </button>
              <button className="cta-secondary">
                Read Whitepaper <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
        <div className="hero-meta fade-up d5">
          <div className="hero-meta-item">
            <div className="hero-meta-val">380B</div>
            <div className="hero-meta-label">Transistors</div>
          </div>
          <div className="hero-meta-item">
            <div className="hero-meta-val">900</div>
            <div className="hero-meta-label">TFLOPS FP16</div>
          </div>
          <div className="hero-meta-item">
            <div className="hero-meta-val">192GB</div>
            <div className="hero-meta-label">HBM3e Memory</div>
          </div>
          <div className="hero-meta-item">
            <div className="hero-meta-val">4nm</div>
            <div className="hero-meta-label">Process Node</div>
          </div>
        </div>
        <div className="hero-scroll fade-up d7">
          <div className="hero-scroll-line" />
          <span className="hero-scroll-text">Scroll</span>
        </div>
      </section>

      {/* ═══ TICKER ═══ */}
      <div className="ticker">
        <div className="ticker-track">
          {[...specs, ...specs, ...specs].map((s, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-sep" />
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* ═══ ABOUT ═══ */}
      <section className="section" id="about">
        <div className="section-num">002 — About</div>
        <div className="section-heading">
          BUILDING THE <span className="accent">FOUNDATION</span><br />
          OF MACHINE INTELLIGENCE
        </div>
        <div className="about-grid">
          <div className="about-left">
            <div className="about-quote">
              "We don't build GPUs. We build <span className="accent">reasoning engines</span> — silicon
              that understands the structure of thought itself."
            </div>
            <div className="about-attr">— Dr. Sarah Chen, Founder & CEO</div>
          </div>
          <div className="about-right">
            <p className="about-p">
              Founded in 2021 by a team of semiconductor physicists and AI researchers from
              two research labs, Axiom set out to solve a fundamental problem: existing hardware
              wasn't designed for the workloads that define modern AI.
            </p>
            <p className="about-p">
              Our architecture is built from first principles — not adapted from graphics
              processing, but purpose-engineered for attention mechanisms, sparse computation,
              and the memory access patterns that dominate large-scale neural networks.
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <div className="about-stat-val">$2.4B</div>
                <div className="about-stat-label">Total Funding</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-val">1,200+</div>
                <div className="about-stat-label">Engineers</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-val">47</div>
                <div className="about-stat-label">Patents Filed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PRODUCT ═══ */}
      <section className="section" id="product">
        <div className="section-num">003 — Product</div>
        <div className="section-heading">
          A100X <span className="accent">ARCHITECTURE</span>
        </div>
        <div className="section-sub">
          The Axiom A100X isn't an incremental improvement. It's a rethinking of what
          silicon can do when designed exclusively for intelligence workloads.
        </div>
        <div className="product-hero">
          <div className="chip-container">
            <div className="chip-specs tl">4nm TSMC<br />N4P Process</div>
            <div className="chip-specs tr">380B<br />Transistors</div>
            <div className="chip-specs bl">192GB<br />HBM3e</div>
            <div className="chip-specs br">900 TFLOPS<br />FP16 Peak</div>
            <div className="chip-inner">
              {/* Pins */}
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={`t${i}`} className="chip-pin top" style={{ left: `${20 + i * 13}%` }} />
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={`b${i}`} className="chip-pin bottom" style={{ left: `${20 + i * 13}%` }} />
              ))}
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={`l${i}`} className="chip-pin left" style={{ top: `${25 + i * 18}%` }} />
              ))}
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={`r${i}`} className="chip-pin right" style={{ top: `${25 + i * 18}%` }} />
              ))}
              <div className="chip-label">A100X</div>
            </div>
          </div>
        </div>
        <div className="product-name-row">
          <div className="product-tag active">A100X</div>
          <div className="product-tag">A80</div>
          <div className="product-tag">A60 Edge</div>
          <div className="product-tag">DevKit</div>
        </div>
      </section>

      {/* ═══ BENCHMARKS ═══ */}
      <section className="section" id="benchmarks">
        <div className="section-num">004 — Performance</div>
        <div className="section-heading">
          NUMBERS DON'T <span className="accent">LIE</span>
        </div>
        <div className="section-sub">
          Illustrative figures across training, inference and proprietary
          workloads. Concept numbers, not measurements.
        </div>
        <div className="bench-list">
          {benchmarks.map((b, i) => (
            <div key={i} className="bench-item">
              <div className="bench-label">{b.label}</div>
              <div className="bench-value">{b.value}</div>
              <div className="bench-bar-wrap">
                <div className="bench-bar" style={{ "--target-w": `${b.pct}%` }} />
              </div>
              <div className="bench-sub">{b.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="section" id="features">
        <div className="section-num">005 — Technology</div>
        <div className="section-heading">
          ENGINEERED FOR <span className="accent">INTELLIGENCE</span>
        </div>
        <div className="feat-grid">
          {features.map((f, i) => (
            <div key={i} className="feat-card">
              <div className="feat-num">{f.num}</div>
              <div className="feat-title">{f.title}</div>
              <div className="feat-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PARTNERS ═══ */}
      <section className="section" id="partners">
        <div className="section-num">006 — Ecosystem</div>
        <div className="section-heading">
          TRUSTED BY THE <span className="accent">FRONTIER</span>
        </div>
        <div className="section-sub">
          From the world's leading AI labs to Fortune 100 enterprises and government research institutions.
        </div>
        <div className="partners-grid">
          {partners.map((p, i) => (
            <div key={i} className="partner-cell">{p}</div>
          ))}
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="cta-section" id="cta">
        <div className="cta-heading">
          THE FUTURE IS<br />
          <span className="accent">COMPUTABLE</span>
          <span className="cursor-blink" />
        </div>
        <div className="cta-sub">
          Request early access to the A100X. Limited allocation for Q3 2026. Enterprise
          and research partnerships now open.
        </div>
        <div className="cta-row">
          <button className="cta-primary">
            Request Access <ArrowRight size={16} />
          </button>
          <button className="cta-secondary">
            Contact Sales <ArrowUpRight size={14} />
          </button>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="footer">
        <div className="footer-left">Concept project by Rayyan Ali Shah. Axiom is an invented company.</div>
        <ul className="footer-links">
          <li>Careers</li>
          <li>Press</li>
          <li>Legal</li>
          <li>Security</li>
        </ul>
        <div className="footer-brand">AXIOM</div>
      </footer>
    </>
  );
}
