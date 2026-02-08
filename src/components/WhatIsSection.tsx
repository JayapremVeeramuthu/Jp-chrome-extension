import { Clock, Search, LayoutGrid, Settings, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  { icon: Clock, text: "Clock & personalized greeting" },
  { icon: Search, text: "Integrated search bar" },
  { icon: LayoutGrid, text: "Widgets — Weather, Todo, Shortcuts" },
  { icon: Settings, text: "Full customization panel" },
  { icon: Sparkles, text: "Material You inspired design" },
];

const WhatIsSection = () => (
  <section className="section-padding">
    <div className="max-w-4xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          What is <span className="gradient-text">Zenver OS</span>?
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A Chrome Extension that replaces your New Tab page with a beautiful, productive workspace. Takes less than a minute to set up.
        </p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 gap-4">
        {features.map((f, i) => (
          <AnimatedSection key={f.text} delay={i * 0.1}>
            <div className="glass-panel p-5 flex items-center gap-4 hover-lift">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-foreground font-medium">{f.text}</span>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default WhatIsSection;
