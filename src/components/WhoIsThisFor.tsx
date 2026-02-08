import { Code, Figma, GraduationCap, Laptop } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const personas = [
  { icon: Code, title: "Developers", desc: "Quick links, minimal distractions, keyboard-friendly." },
  { icon: Figma, title: "Designers", desc: "Beautiful aesthetics and customizable theming." },
  { icon: GraduationCap, title: "Students", desc: "Todo lists, focus mode, organized workspace." },
  { icon: Laptop, title: "Remote Workers", desc: "A productive home base for every new tab." },
];

const WhoIsThisFor = () => (
  <section className="section-padding">
    <div className="max-w-4xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Built for <span className="gradient-text">You</span>
        </h2>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 gap-5">
        {personas.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 0.1}>
            <div className="glass-panel p-6 hover-lift group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <p.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{p.title}</h3>
              <p className="text-muted-foreground text-sm">{p.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default WhoIsThisFor;
