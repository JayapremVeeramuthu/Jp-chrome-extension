import { Brain, Palette, Settings, Shield, Zap, Gift } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const cards = [
  { icon: Brain, title: "Focus-first design", desc: "A calm workspace that helps you stay productive, not distracted." },
  { icon: Palette, title: "Material You inspired", desc: "Modern, dynamic theming that adapts to your style." },
  { icon: Settings, title: "Fully customizable", desc: "Adjust colors, blur, density, widgets, and shortcuts." },
  { icon: Shield, title: "No account, no tracking", desc: "Your data stays on your device. Nothing scary here." },
  { icon: Zap, title: "Fast & lightweight", desc: "Loads instantly. No performance hit to your browser." },
  { icon: Gift, title: "Free to use", desc: "No subscriptions, no premium tiers. Just use it." },
];

const WhySection = () => (
  <section className="section-padding">
    <div className="max-w-5xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Why <span className="gradient-text">Zenver OS</span>?
        </h2>
        <p className="text-lg text-muted-foreground">Built for people who care about how they work.</p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c, i) => (
          <AnimatedSection key={c.title} delay={i * 0.08}>
            <div className="glass-panel p-6 h-full hover-lift group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <c.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{c.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default WhySection;
