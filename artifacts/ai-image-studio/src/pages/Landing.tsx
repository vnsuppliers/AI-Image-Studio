import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Sparkles, ChevronRight, Zap, Shrink, FileUp, Sliders, HardDrive,
  Wand2, UploadCloud, CheckCircle2, Download, Minimize2, Maximize2,
  Image, ArrowRight, Star, Shield, Clock
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

const fadeIn = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 } };
const staggerContainer = { animate: { transition: { staggerChildren: 0.1 } } };

// ── Inline UI mockup components (no external images) ──────────────────────────

function HeroMockup() {
  return (
    <div className="relative rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-violet-200/40 overflow-hidden">
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <div className="flex-1 mx-4 h-6 rounded-md bg-gray-200 flex items-center px-3">
          <span className="text-[10px] text-gray-400 font-mono">ai-image-studio.replit.app</span>
        </div>
      </div>

      {/* App content */}
      <div className="flex h-64 sm:h-80">
        {/* Sidebar */}
        <div className="w-28 bg-gray-50 border-r border-gray-100 flex flex-col gap-1 p-2 flex-shrink-0">
          {[
            { icon: "▦", label: "Dashboard" },
            { icon: "✦", label: "Studio",    active: true },
            { icon: "⏱", label: "History" },
            { icon: "⬇", label: "Downloads" },
          ].map(({ icon, label, active }) => (
            <div key={label} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-medium ${active ? "bg-violet-600 text-white" : "text-gray-500"}`}>
              <span className="text-sm">{icon}</span>
              <span className="hidden sm:inline">{label}</span>
            </div>
          ))}
        </div>

        {/* Main area */}
        <div className="flex-1 p-3 space-y-2.5 overflow-hidden">
          {/* Step label */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center">
              <span className="text-white text-[9px] font-bold">2</span>
            </div>
            <span className="text-xs font-semibold text-gray-700">Choose Your Goal</span>
          </div>

          {/* Goal cards */}
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { icon: "✦", label: "Sharpen", active: true },
              { icon: "−", label: "Compress" },
              { icon: "+", label: "Upscale" },
              { icon: "↕", label: "Resize" },
            ].map(({ icon, label, active }) => (
              <div key={label} className={`flex flex-col items-center py-2 rounded-lg border text-center ${
                active ? "border-violet-500 bg-violet-50" : "border-gray-200 bg-white"
              }`}>
                <span className={`text-sm font-bold ${active ? "text-violet-600" : "text-gray-400"}`}>{icon}</span>
                <span className={`text-[9px] font-semibold mt-0.5 ${active ? "text-violet-700" : "text-gray-500"}`}>{label}</span>
              </div>
            ))}
          </div>

          {/* Before/after preview strip */}
          <div className="relative rounded-lg overflow-hidden border border-gray-200 h-20 flex">
            <div className="flex-1 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              <div className="space-y-1 opacity-60">
                <div className="w-12 h-1.5 bg-gray-400 rounded blur-[1px]" />
                <div className="w-8 h-1.5 bg-gray-400 rounded blur-[1px]" />
                <div className="w-10 h-1.5 bg-gray-400 rounded blur-[1px]" />
              </div>
              <span className="absolute top-1 left-2 text-[8px] text-gray-500 font-medium bg-white/70 px-1 rounded">Before</span>
            </div>
            <div className="w-0.5 bg-violet-500 relative z-10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-violet-500 rounded-full shadow-sm" />
            </div>
            <div className="flex-1 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <div className="space-y-1">
                <div className="w-12 h-1.5 bg-slate-500 rounded" />
                <div className="w-8 h-1.5 bg-slate-500 rounded" />
                <div className="w-10 h-1.5 bg-slate-500 rounded" />
              </div>
              <span className="absolute top-1 right-2 text-[8px] text-violet-600 font-bold bg-violet-50 px-1 rounded">After ✓</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[9px] text-gray-400">
              <span>Processing...</span><span>78%</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-violet-500 rounded-full"
                initial={{ width: "10%" }}
                animate={{ width: "78%" }}
                transition={{ duration: 2.5, ease: "easeOut", repeat: Infinity, repeatDelay: 1.5 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UploadVisual() {
  return (
    <div className="rounded-xl border-2 border-dashed border-violet-200 bg-violet-50/50 p-8 flex flex-col items-center gap-3">
      <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-500">
        <UploadCloud className="h-7 w-7" />
      </div>
      <p className="font-semibold text-gray-700">Drag & drop your image</p>
      <p className="text-xs text-gray-400">JPG, PNG, WEBP, AVIF — up to 100 MB</p>
      <div className="mt-2 bg-violet-600 text-white text-sm font-semibold px-6 py-2 rounded-lg">Browse Files</div>
    </div>
  );
}

function GoalSelectVisual() {
  return (
    <div className="rounded-xl bg-white border border-gray-200 p-4 space-y-3">
      <p className="text-sm font-semibold text-gray-700">What do you want to do?</p>
      <div className="grid grid-cols-2 gap-2">
        {[
          { icon: Wand2, label: "Sharpen & Enhance", sub: "Fix blurry images", active: true },
          { icon: Minimize2, label: "Compress", sub: "Reduce file size" },
          { icon: Maximize2, label: "Upscale", sub: "Increase resolution" },
          { icon: FileUp, label: "Convert Format", sub: "Change file type" },
        ].map(({ icon: Icon, label, sub, active }) => (
          <div key={label} className={`flex flex-col items-start p-3 rounded-lg border-2 ${active ? "border-violet-500 bg-violet-50" : "border-gray-200 bg-gray-50"}`}>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center mb-1.5 ${active ? "bg-violet-600 text-white" : "bg-gray-200 text-gray-500"}`}>
              <Icon className="h-3.5 w-3.5" />
            </div>
            <p className={`text-xs font-bold ${active ? "text-violet-700" : "text-gray-600"}`}>{label}</p>
            <p className="text-[10px] text-gray-400">{sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultVisual() {
  return (
    <div className="rounded-xl bg-white border border-gray-200 overflow-hidden">
      <div className="relative h-32 flex">
        <div className="flex-1 bg-gradient-to-br from-gray-200 to-gray-300" />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0 40% 0 0)" }}>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-400" style={{ filter: "contrast(1.2) saturate(1.1)" }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-0.5 h-full bg-white/80 shadow" />
        </div>
        <span className="absolute top-2 left-2 text-[9px] bg-violet-600 text-white px-2 py-0.5 rounded-full font-bold">After</span>
        <span className="absolute top-2 right-2 text-[9px] bg-black/40 text-white px-2 py-0.5 rounded-full font-bold">Before</span>
        <div className="absolute bottom-2 inset-x-0 flex justify-center">
          <span className="text-[9px] bg-black/30 text-white px-2 py-0.5 rounded-full">← Drag to compare →</span>
        </div>
      </div>
      <div className="p-3 flex gap-2">
        <div className="flex-1 text-center bg-red-50 border border-red-100 rounded-lg p-2">
          <p className="text-[9px] text-gray-400">Original</p>
          <p className="text-xs font-bold text-red-500">3.2 MB</p>
        </div>
        <div className="flex-1 text-center bg-green-50 border border-green-200 rounded-lg p-2">
          <p className="text-[9px] text-green-600">Output</p>
          <p className="text-xs font-bold text-green-700">840 KB</p>
        </div>
        <div className="flex-1 text-center bg-gray-50 border border-gray-100 rounded-lg p-2">
          <p className="text-[9px] text-gray-400">Saved</p>
          <p className="text-xs font-bold text-gray-700">74%</p>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ── HERO ── */}
        <section className="relative pt-28 pb-20 md:pt-40 md:pb-28 overflow-hidden">
          {/* Gradient bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-blue-50 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-200/30 rounded-full blur-3xl pointer-events-none" />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              {/* Copy */}
              <motion.div
                className="flex-1 text-center lg:text-left"
                initial="initial" animate="animate" variants={staggerContainer}
              >
                <motion.div variants={fadeIn}>
                  <Badge className="bg-violet-100 text-violet-700 border-violet-200 mb-6 text-sm px-4 py-1.5 font-medium">
                    <Sparkles className="mr-2 h-3.5 w-3.5" /> AI Image Studio — v2.0
                  </Badge>
                </motion.div>

                <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                  Make every image<br />
                  <span className="text-violet-600">pixel-perfect.</span>
                </motion.h1>

                <motion.p variants={fadeIn} className="text-lg text-gray-500 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Sharpen blurry photos, compress without losing quality, upscale to 8K, or convert formats — all in your browser with real AI processing.
                </motion.p>

                <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <Link href="/dashboard/studio">
                    <Button size="lg" className="bg-violet-600 hover:bg-violet-700 text-white h-12 px-8 text-base shadow-lg shadow-violet-200">
                      Try it Free <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/dashboard/pricing">
                    <Button variant="outline" size="lg" className="h-12 px-8 text-base border-gray-300 text-gray-700 hover:bg-gray-50">
                      View Pricing
                    </Button>
                  </Link>
                </motion.div>

                <motion.div variants={fadeIn} className="flex items-center gap-6 mt-8 justify-center lg:justify-start text-sm text-gray-400">
                  {[
                    { icon: Shield, text: "No account needed" },
                    { icon: Zap, text: "Instant results" },
                    { icon: Star, text: "100% free to start" },
                  ].map(({ icon: Icon, text }) => (
                    <span key={text} className="flex items-center gap-1.5">
                      <Icon className="h-4 w-4 text-violet-400" /> {text}
                    </span>
                  ))}
                </motion.div>
              </motion.div>

              {/* Hero mockup */}
              <motion.div
                className="flex-1 w-full max-w-lg lg:max-w-none"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <HeroMockup />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── STATS BANNER ── */}
        <section className="border-y border-gray-100 bg-gray-50 py-8">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "5M+",  label: "Images processed" },
                { value: "70%",  label: "Average size reduction" },
                { value: "8×",   label: "AI upscale factor" },
                { value: "100%", label: "Browser-native, no upload fees" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-3xl font-extrabold text-violet-600">{value}</p>
                  <p className="text-sm text-gray-500 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section id="features" className="py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge className="bg-violet-50 text-violet-600 border-violet-100 mb-4">Features</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything your images need</h2>
              <p className="text-gray-500 text-lg">One studio. Five goals. Unlimited results.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Wand2,     title: "Sharpen & Enhance",    desc: "Upload a blurry image and watch our convolution-kernel AI make it crisp, clear, and detailed in seconds." },
                { icon: Shrink,    title: "Smart Compression",    desc: "Dial in a target size (e.g. 50 KB) and we handle the math — quality slider auto-adjusts accordingly." },
                { icon: Maximize2, title: "AI Upscaling",         desc: "Scale from a tiny photo to 4K or 8K. AI fills in the missing pixels with context-aware detail." },
                { icon: Sliders,   title: "Exact Resize",         desc: "Choose from presets — 1080p, 4K, Instagram, YouTube Thumbnail — or type exact pixel dimensions." },
                { icon: FileUp,    title: "Format Conversion",    desc: "Convert between JPG, PNG, WEBP, and AVIF. See estimated file sizes before you generate." },
                { icon: HardDrive, title: "Before / After Slider",desc: "Drag an interactive slider over your result to compare the original and optimised image side-by-side." },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="border-gray-200 hover:border-violet-300 hover:shadow-md transition-all h-full">
                    <CardContent className="p-6">
                      <div className="w-11 h-11 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600 mb-4">
                        <f.icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="how-it-works" className="py-24 bg-gray-50 border-y border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge className="bg-violet-50 text-violet-600 border-violet-100 mb-4">How it works</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Three steps to a perfect image</h2>
              <p className="text-gray-500 text-lg">No account required. Works entirely in your browser.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  n: "01", title: "Upload", desc: "Drag & drop or browse. Supports JPG, PNG, WEBP, AVIF up to 100 MB.",
                  visual: <UploadVisual />,
                },
                {
                  n: "02", title: "Choose Your Goal", desc: "Pick Sharpen, Compress, Upscale, Resize, or Convert — each with dedicated controls.",
                  visual: <GoalSelectVisual />,
                },
                {
                  n: "03", title: "Generate & Download", desc: "See a real before/after comparison, then download your processed image instantly.",
                  visual: <ResultVisual />,
                },
              ].map(({ n, title, desc, visual }, i) => (
                <motion.div
                  key={n}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col gap-5"
                >
                  {/* Visual */}
                  {visual}

                  {/* Text */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-violet-600 text-white flex items-center justify-center text-sm font-black flex-shrink-0">
                      {n}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/dashboard/studio">
                <Button size="lg" className="bg-violet-600 hover:bg-violet-700 text-white h-12 px-10 shadow-lg shadow-violet-200">
                  Try it Now — It's Free <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section id="pricing" className="py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge className="bg-violet-50 text-violet-600 border-violet-100 mb-4">Pricing</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
              <p className="text-gray-500 text-lg">Start for free. Upgrade when you need more.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  name: "Hobby", price: "$0", period: "/mo", desc: "For personal projects",
                  features: ["50 images per month", "Basic compression", "Up to 4K resolution", "10 MB per file"],
                  missing: ["Batch processing", "AI upscaling"],
                  cta: "Get Started Free", ctaVariant: "outline" as const, href: "/register",
                },
                {
                  name: "Pro", price: "$29", period: "/mo", desc: "For professionals", popular: true,
                  features: ["Unlimited processing", "All formats (WEBP, AVIF)", "Up to 8K resolution", "100 MB per file", "Batch processing", "AI upscaling 2×/4×/8×", "Priority support"],
                  cta: "Upgrade to Pro", ctaVariant: "default" as const, href: "/register",
                },
                {
                  name: "Enterprise", price: "Custom", period: "", desc: "For teams & apps",
                  features: ["Everything in Pro", "REST API access", "Custom AI models", "Dedicated manager", "SLA guarantee", "Custom onboarding"],
                  cta: "Contact Sales", ctaVariant: "outline" as const, href: "/register",
                },
              ].map(({ name, price, period, desc, features, missing, cta, ctaVariant, href, popular }) => (
                <div key={name} className={`relative flex flex-col rounded-2xl border p-8 ${popular ? "border-violet-500 shadow-xl shadow-violet-100 bg-white" : "border-gray-200 bg-white"}`}>
                  {popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-violet-600 text-white border-0 px-4 py-1">Most Popular</Badge>
                    </div>
                  )}
                  {popular && <div className="absolute top-0 inset-x-0 h-1 bg-violet-600 rounded-t-2xl" />}
                  <h3 className="text-xl font-bold text-gray-800">{name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{desc}</p>
                  <div className="mt-4 mb-6">
                    <span className="text-4xl font-extrabold text-gray-900">{price}</span>
                    <span className="text-gray-400">{period}</span>
                  </div>
                  <ul className="space-y-2.5 flex-1 mb-8">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600">
                        <CheckCircle2 className="h-4 w-4 text-violet-500 flex-shrink-0" /> {f}
                      </li>
                    ))}
                    {missing?.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300 line-through">
                        <div className="h-4 w-4 rounded-full border border-gray-200 flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={href}>
                    <Button variant={ctaVariant} className={`w-full h-11 ${popular ? "bg-violet-600 hover:bg-violet-700 text-white" : ""}`}>
                      {cta}
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-12">
              <Badge className="bg-violet-50 text-violet-600 border-violet-100 mb-4">FAQ</Badge>
              <h2 className="text-3xl md:text-4xl font-bold">Frequently asked questions</h2>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-3">
              {[
                { q: "Does it work without creating an account?", a: "Yes! You can use the Studio immediately — no sign-up required. Create an account to save history and access Pro features." },
                { q: "What file formats are supported?", a: "We support JPG, PNG, WEBP, and AVIF for both input and output. GIF and HEIC are supported for input." },
                { q: "How does the AI sharpening work?", a: "We apply a pixel-level convolution kernel (similar to unsharp masking in Photoshop) directly in your browser via the Canvas API. Adjustable passes and strength let you control the intensity." },
                { q: "Is there a file size limit?", a: "Free tier: up to 10 MB per image. Pro tier: up to 100 MB per image." },
                { q: "Do you store my images?", a: "No — all processing happens in your browser. Images are never sent to a server and are deleted when you close the tab." },
                { q: "Can I access this via API?", a: "API access is available on Enterprise plans. Contact our sales team for documentation and key access." },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-gray-200 rounded-xl px-6 data-[state=open]:shadow-sm">
                  <AccordionTrigger className="text-left font-semibold text-gray-800 py-5">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-gray-500 leading-relaxed pb-5">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-violet-600 text-white">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to make your images perfect?</h2>
              <p className="text-violet-200 text-lg mb-8">Free to use. No account required. Results in seconds.</p>
              <Link href="/dashboard/studio">
                <Button size="lg" className="bg-white text-violet-600 hover:bg-violet-50 h-12 px-10 text-base font-semibold shadow-lg">
                  Open Image Studio <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
