import { Check } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const points = [
  "Zenver OS automatically overrides New Tab",
  "No extra permissions needed",
  "Works offline",
  "Safe & reversible anytime",
];

const DefaultTabSection = () => (
  <section className="section-padding">
    <div className="max-w-3xl mx-auto">
      <AnimatedSection className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Sets as <span className="gradient-text">Default New Tab</span>
        </h2>
        <p className="text-lg text-muted-foreground">You're in control. No surprises.</p>
      </AnimatedSection>

      <AnimatedSection>
        <div className="glass-panel p-8">
          <div className="space-y-4">
            {points.map((p) => (
              <div key={p} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="text-foreground">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default DefaultTabSection;
