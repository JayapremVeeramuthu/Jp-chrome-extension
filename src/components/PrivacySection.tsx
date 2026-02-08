import { ShieldCheck, UserX, CloudOff, EyeOff, Ban, HardDrive } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const items = [
  { icon: UserX, text: "No login required" },
  { icon: CloudOff, text: "No cloud sync" },
  { icon: EyeOff, text: "No tracking" },
  { icon: Ban, text: "No ads" },
  { icon: ShieldCheck, text: "No data collection" },
  { icon: HardDrive, text: "Everything stored locally" },
];

const PrivacySection = () => (
  <section className="section-padding">
    <div className="max-w-4xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Your <span className="gradient-text">Privacy Matters</span>
        </h2>
        <p className="text-lg text-muted-foreground">Nothing scary here. Your browser, your data.</p>
      </AnimatedSection>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <AnimatedSection key={item.text} delay={i * 0.08}>
            <div className="glass-panel p-5 flex items-center gap-3 hover-lift">
              <item.icon className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-foreground font-medium text-sm">{item.text}</span>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default PrivacySection;
