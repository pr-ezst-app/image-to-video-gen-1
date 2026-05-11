import { useEffect, useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMAGE = "https://cdn.ezst.app/projects/ec61d56b-5bb4-421d-b3a9-644b2be39e64/files/86e56ac7-f239-49ee-9727-2a00440fb690.jpg";

const MODELS = [
  {
    name: "Lumina Pro",
    tag: "Cinematic",
    desc: "Ultra-realistic cinematic output optimized for feature-length productions. 8K support, HDR color grading.",
    fps: "60fps",
    res: "8K",
    style: "Cinematic",
  },
  {
    name: "SwiftFrame",
    tag: "Fast",
    desc: "Lightning-fast generation for rapid iteration and preview rendering. Perfect for ideation phases.",
    fps: "30fps",
    res: "4K",
    style: "Universal",
  },
  {
    name: "ArtFlow",
    tag: "Creative",
    desc: "Stylized and artistic outputs with fine-grained control over visual aesthetics and motion.",
    fps: "24fps",
    res: "4K",
    style: "Artistic",
  },
  {
    name: "DocuLens",
    tag: "Documentary",
    desc: "Specialized for documentary and corporate content. Hyper-realistic human subjects and environments.",
    fps: "25fps",
    res: "4K",
    style: "Realistic",
  },
];

const GALLERY = [
  { title: "Urban Horizon", category: "Cinematic", duration: "0:45", model: "Lumina Pro" },
  { title: "Ocean Depths", category: "Nature", duration: "1:20", model: "ArtFlow" },
  { title: "Product Launch", category: "Commercial", duration: "0:30", model: "SwiftFrame" },
  { title: "City of Light", category: "Cinematic", duration: "2:10", model: "Lumina Pro" },
  { title: "Abstract Motion", category: "Creative", duration: "0:55", model: "ArtFlow" },
  { title: "Executive Profile", category: "Documentary", duration: "3:00", model: "DocuLens" },
];

const FORMATS = [
  { ext: "MP4", desc: "Universal compatibility" },
  { ext: "MOV", desc: "ProRes for editing" },
  { ext: "WebM", desc: "Web-optimized" },
  { ext: "MXF", desc: "Broadcast standard" },
];

const RESOLUTIONS = ["720p HD", "1080p FHD", "2K DCI", "4K UHD", "8K Ultra"];

const FAQS = [
  {
    q: "What video formats can I export?",
    a: "FrameAI supports MP4 (H.264/H.265), MOV (ProRes 422/4444), WebM (VP9), and MXF for broadcast. All formats are available from the export panel.",
  },
  {
    q: "How long does generation take?",
    a: "Generation time depends on resolution and length. A 4K, 30-second clip takes approximately 2–4 minutes with Lumina Pro. SwiftFrame delivers previews in under 60 seconds.",
  },
  {
    q: "Can I use generated videos commercially?",
    a: "Yes. All content generated on FrameAI is fully licensed for commercial use, including advertising, broadcast, and distribution, with no royalties.",
  },
  {
    q: "Is there a free trial?",
    a: "New accounts receive 5 free generation credits — enough to produce approximately 3 minutes of 4K video across any model.",
  },
  {
    q: "What makes FrameAI different from competitors?",
    a: "Our proprietary temporal coherence engine ensures smooth, artifact-free motion across every frame, paired with professional-grade color science that rivals traditional production pipelines.",
  },
];

function useScrollFade() {
  useEffect(() => {
    const els = document.querySelectorAll(".scroll-fade");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Index() {
  useScrollFade();
  const [activeSection, setActiveSection] = useState("home");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [generating, setGenerating] = useState(false);
  const [genPrompt, setGenPrompt] = useState("");
  const [selectedModel, setSelectedModel] = useState("Lumina Pro");
  const [selectedRes, setSelectedRes] = useState("4K UHD");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = ["home", "generator", "models", "gallery", "contact", "faq"];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const handleGenerate = () => {
    if (!genPrompt.trim()) return;
    setGenerating(true);
    setTimeout(() => setGenerating(false), 4000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
          <div className="flex items-center gap-1">
            <span className="font-display text-xl text-gold tracking-widest font-semibold">FRAME</span>
            <span className="font-display text-xl tracking-widest font-light opacity-50">AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {sections.map((s) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                className={`nav-link ${activeSection === s ? "!text-gold" : ""}`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            className="btn-primary hidden md:block text-xs px-6 py-2"
            onClick={() => scrollTo("generator")}
          >
            Start Free
          </button>
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Icon name={mobileMenuOpen ? "X" : "Menu"} size={20} className="text-gold" />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border/50 px-6 py-4 flex flex-col gap-4">
            {sections.map((s) => (
              <button key={s} onClick={() => scrollTo(s)} className="nav-link text-left">
                {s}
              </button>
            ))}
            <button className="btn-primary mt-2" onClick={() => scrollTo("generator")}>
              Start Free
            </button>
          </div>
        )}
      </nav>

      {/* HOME / HERO */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-16">
          <div className="max-w-2xl">
            <p className="section-label mb-6 animate-fade-up">AI Video Generation Platform</p>
            <h1 className="font-display text-6xl lg:text-8xl leading-[0.92] mb-8 animate-fade-up-delay-1">
              <span className="text-foreground">Create</span>
              <br />
              <span className="text-gold italic">Extraordinary</span>
              <br />
              <span className="text-foreground">Video</span>
            </h1>
            <p className="text-muted-foreground text-lg font-light leading-relaxed mb-10 animate-fade-up-delay-2 max-w-xl">
              Professional-grade AI video generation with cinematic quality, multi-format export, and resolutions up to 8K.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up-delay-3">
              <button className="btn-primary" onClick={() => scrollTo("generator")}>
                Generate Now
              </button>
              <button className="btn-outline" onClick={() => scrollTo("gallery")}>
                View Gallery
              </button>
            </div>

            <div className="mt-16 flex gap-12 animate-fade-up-delay-3">
              {[
                ["4", "AI Models"],
                ["8K", "Resolution"],
                ["12+", "Export Formats"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-gold">{num}</p>
                  <p className="text-muted-foreground text-xs uppercase tracking-widest mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in">
          <span className="section-label" style={{ fontSize: "0.6rem" }}>
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-yellow-600 to-transparent" />
        </div>
      </section>

      <div className="divider-gold" />

      {/* GENERATOR */}
      <section id="generator" className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="scroll-fade mb-16">
            <p className="section-label mb-4">Generator</p>
            <h2 className="font-display text-5xl lg:text-6xl">
              Describe Your <span className="text-gold italic">Vision</span>
            </h2>
          </div>

          <div className="scroll-fade grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-surface border border-border rounded-sm p-8">
              <label className="section-label block mb-4">Prompt</label>
              <textarea
                className="w-full bg-transparent text-foreground resize-none outline-none text-base font-light leading-relaxed placeholder:text-muted-foreground/40 border-b border-border/50 pb-4 mb-6"
                rows={5}
                placeholder="A cinematic drone shot over a misty mountain range at golden hour, sweeping slowly left with shallow depth of field, film grain…"
                value={genPrompt}
                onChange={(e) => setGenPrompt(e.target.value)}
              />

              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div>
                  <label className="section-label block mb-2">Model</label>
                  <select
                    className="w-full bg-surface-2 border border-border text-foreground text-sm px-3 py-2 outline-none rounded-sm"
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                  >
                    {MODELS.map((m) => (
                      <option key={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="section-label block mb-2">Resolution</label>
                  <select
                    className="w-full bg-surface-2 border border-border text-foreground text-sm px-3 py-2 outline-none rounded-sm"
                    value={selectedRes}
                    onChange={(e) => setSelectedRes(e.target.value)}
                  >
                    {RESOLUTIONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="section-label block mb-2">Duration</label>
                  <select className="w-full bg-surface-2 border border-border text-foreground text-sm px-3 py-2 outline-none rounded-sm">
                    <option>5 seconds</option>
                    <option>10 seconds</option>
                    <option>30 seconds</option>
                    <option>1 minute</option>
                    <option>3 minutes</option>
                  </select>
                </div>
              </div>

              <button
                className="btn-primary w-full flex items-center justify-center gap-3"
                onClick={handleGenerate}
                disabled={generating}
              >
                {generating ? (
                  <>
                    <Icon name="Loader2" size={16} className="animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Icon name="Sparkles" size={16} />
                    Generate Video
                  </>
                )}
              </button>

              {generating && (
                <div className="mt-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs text-muted-foreground">Processing frames…</span>
                    <span className="text-xs text-gold">~2 min</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4">
              <div className="bg-surface border border-border rounded-sm p-6">
                <p className="section-label mb-5">Export Formats</p>
                <div className="flex flex-col gap-0">
                  {FORMATS.map((f) => (
                    <div
                      key={f.ext}
                      className="flex items-center gap-4 py-3 border-b border-border/40 last:border-0"
                    >
                      <span className="font-display text-gold text-lg w-12">{f.ext}</span>
                      <span className="text-muted-foreground text-sm">{f.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-surface border border-border rounded-sm p-6">
                <p className="section-label mb-5">Resolutions</p>
                <div className="flex flex-wrap gap-2">
                  {RESOLUTIONS.map((r) => (
                    <button
                      key={r}
                      onClick={() => setSelectedRes(r)}
                      className={`px-3 py-1.5 text-xs border transition-all ${
                        selectedRes === r
                          ? "border-yellow-600 text-gold bg-yellow-900/20"
                          : "border-border text-muted-foreground hover:border-yellow-700/50"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* MODELS */}
      <section id="models" className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="scroll-fade mb-16">
            <p className="section-label mb-4">Models</p>
            <h2 className="font-display text-5xl lg:text-6xl">
              Four Engines,
              <br />
              <span className="text-gold italic">Infinite Possibilities</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {MODELS.map((m, i) => (
              <div
                key={m.name}
                className="scroll-fade bg-surface border border-border rounded-sm p-7 card-hover relative overflow-hidden group"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="section-label text-muted-foreground">{m.tag}</span>
                <h3 className="font-display text-2xl mt-3 mb-4 text-foreground">{m.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{m.desc}</p>
                <div className="flex flex-col gap-2 border-t border-border/40 pt-5">
                  {[
                    ["Frame Rate", m.fps],
                    ["Resolution", m.res],
                    ["Style", m.style],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{k}</span>
                      <span className="text-gold">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* GALLERY */}
      <section id="gallery" className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="scroll-fade mb-16">
            <p className="section-label mb-4">Gallery</p>
            <h2 className="font-display text-5xl lg:text-6xl">
              Recent <span className="text-gold italic">Generations</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {GALLERY.map((item, i) => (
              <div
                key={item.title}
                className="scroll-fade group relative aspect-video bg-surface border border-border rounded-sm overflow-hidden card-hover cursor-pointer"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 group-hover:opacity-55 transition-opacity duration-500 scale-105 group-hover:scale-100"
                  style={{ backgroundImage: `url(${HERO_IMAGE})`, filter: `hue-rotate(${i * 30}deg)` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="section-label bg-background/70 backdrop-blur-sm px-2 py-1 text-[0.6rem]">
                    {item.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-background/70 backdrop-blur-sm px-2 py-1">
                  <span className="text-xs text-foreground">{item.duration}</span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full border border-yellow-600/60 flex items-center justify-center bg-background/50 backdrop-blur-sm">
                    <Icon name="Play" size={18} className="text-gold ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-display text-lg text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.model}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div className="scroll-fade">
            <p className="section-label mb-4">Contact</p>
            <h2 className="font-display text-5xl lg:text-6xl mb-6">
              Let's Talk
              <br />
              <span className="text-gold italic">Production</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
              Whether you're a solo filmmaker or a large studio, we have a plan tailored to your workflow. Reach out for a demo or bespoke enterprise pricing.
            </p>
            <div className="flex flex-col gap-5">
              {[
                { icon: "Mail", label: "Email", value: "studio@frameai.io" },
                { icon: "MessageSquare", label: "Live Chat", value: "Available 24/7" },
                { icon: "Building2", label: "Enterprise", value: "Custom solutions" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-yellow-700/40 flex items-center justify-center">
                    <Icon name={c.icon} size={16} className="text-gold" fallback="Mail" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{c.label}</p>
                    <p className="text-sm text-foreground">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="scroll-fade bg-surface border border-border rounded-sm p-8">
            <div className="flex flex-col gap-5">
              {["Full Name", "Email Address", "Company"].map((field) => (
                <div key={field}>
                  <label className="section-label block mb-2">{field}</label>
                  <input
                    type="text"
                    placeholder={`Enter your ${field.toLowerCase()}…`}
                    className="w-full bg-transparent border-b border-border/60 focus:border-yellow-700/60 text-foreground text-sm py-2 outline-none placeholder:text-muted-foreground/40 transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="section-label block mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project…"
                  className="w-full bg-transparent border-b border-border/60 focus:border-yellow-700/60 text-foreground text-sm py-2 outline-none resize-none placeholder:text-muted-foreground/40 transition-colors"
                />
              </div>
              <button className="btn-primary mt-2 flex items-center justify-center gap-2">
                <Icon name="Send" size={14} />
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* FAQ */}
      <section id="faq" className="py-28 px-6 lg:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="scroll-fade mb-16 text-center">
            <p className="section-label mb-4">FAQ</p>
            <h2 className="font-display text-5xl lg:text-6xl">
              Common <span className="text-gold italic">Questions</span>
            </h2>
          </div>

          <div className="flex flex-col gap-0">
            {FAQS.map((faq, i) => (
              <div key={i} className="scroll-fade border-b border-border/50">
                <button
                  className="w-full text-left py-6 flex items-start justify-between gap-6 group"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-display text-xl lg:text-2xl text-foreground group-hover:text-gold transition-colors leading-snug">
                    {faq.q}
                  </span>
                  <Icon
                    name={openFaq === i ? "Minus" : "Plus"}
                    size={18}
                    className="text-gold flex-shrink-0 mt-1"
                  />
                </button>
                {openFaq === i && (
                  <p className="text-muted-foreground leading-relaxed pb-6 text-sm max-w-2xl animate-fade-up">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* FOOTER */}
      <footer className="py-12 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-1">
            <span className="font-display text-lg text-gold tracking-widest font-semibold">FRAME</span>
            <span className="font-display text-lg tracking-widest font-light opacity-50">AI</span>
          </div>
          <p className="text-muted-foreground text-xs">© 2026 FrameAI. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Docs"].map((link) => (
              <button
                key={link}
                className="text-muted-foreground text-xs hover:text-gold transition-colors uppercase tracking-wider"
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}