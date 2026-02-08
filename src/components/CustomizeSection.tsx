import { Palette, Droplets, LayoutGrid, PlusCircle, Link2, RotateCcw } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const options = [
  { icon: Palette, label: "Change accent color" },
  { icon: Droplets, label: "Adjust blur & radius" },
  { icon: LayoutGrid, label: "Switch density" },
  { icon: PlusCircle, label: "Add/remove widgets" },
  { icon: Link2, label: "Edit shortcuts" },
  { icon: RotateCcw, label: "Reset workspace" },
];

const CustomizeSection = () => (
  <section className="section-padding">
    <div className="max-w-4xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Make it <span className="gradient-text">Yours</span>
        </h2>
        <p className="text-lg text-muted-foreground">Every detail is customizable. All changes saved locally in your browser.</p>
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {options.map((o, i) => (
          <AnimatedSection key={o.label} delay={i * 0.08}>
            <div className="glass-panel p-5 text-center hover-lift group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <o.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">{o.label}</span>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default CustomizeSection;
