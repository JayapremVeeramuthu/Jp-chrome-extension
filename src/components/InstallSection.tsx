import { Download, FolderOpen, Globe, ToggleRight, Upload, PartyPopper } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    icon: Download,
    title: "Download Extension",
    desc: 'Click "Download Zenver OS" — you\'ll receive a ZIP file.',
  },
  {
    icon: FolderOpen,
    title: "Extract the Folder",
    desc: "Right-click the ZIP → Extract. You'll see a zenver-os-extension folder.",
  },
  {
    icon: Globe,
    title: "Open Extensions Page",
    desc: "Go to chrome://extensions in your browser address bar.",
    code: "chrome://extensions",
  },
  {
    icon: ToggleRight,
    title: "Enable Developer Mode",
    desc: 'Toggle "Developer mode" in the top-right corner.',
  },
  {
    icon: Upload,
    title: "Load Unpacked Extension",
    desc: 'Click "Load unpacked" and select the zenver-os-extension folder.',
  },
  {
    icon: PartyPopper,
    title: "Open a New Tab 🎉",
    desc: "Open a new tab — Zenver OS loads automatically. Setup complete!",
  },
];

const InstallSection = () => (
  <section id="install" className="section-padding">
    <div className="max-w-3xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          How to <span className="gradient-text">Install</span>
        </h2>
        <p className="text-lg text-muted-foreground">
          No worries — takes less than a minute. No technical skills needed.
        </p>
      </AnimatedSection>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

        <div className="space-y-6">
          {steps.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.1}>
              <div className="glass-panel p-6 md:pl-20 relative hover-lift">
                <div className="absolute left-4 top-6 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center hidden md:flex z-10">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex items-center gap-3 mb-2 md:hidden">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <s.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">Step {i + 1}</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground mb-1 hidden md:block">Step {i + 1}</span>
                <h3 className="text-lg font-semibold text-foreground mb-1">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
                {s.code && (
                  <code className="inline-block mt-2 px-3 py-1.5 rounded-lg bg-secondary text-primary text-sm font-mono">
                    {s.code}
                  </code>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <AnimatedSection delay={0.6} className="mt-8">
        <div className="glass-panel-strong p-6 text-center glow-primary-sm">
          <p className="text-foreground font-medium">
            ✅ If you see Zenver OS when you open a new tab, setup is complete.
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default InstallSection;
