import { motion } from "framer-motion";
import { Download, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroMockup from "@/assets/image.png";

const HeroSection = () => {
 const handleDownload = () => {
  const link = document.createElement("a");
  link.href = "/zenver-os-extension.zip"; // ✅ NO /public
  link.download = "zenver-os-extension.zip";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  return (

    
    <section className="relative min-h-screen flex flex-col items-center justify-center section-padding overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="inline-block px-4 py-1.5 mb-8 text-sm font-medium rounded-full glass-panel text-primary">
            Chrome Extension · Free & Open
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-balance"
        >
          Turn your Chrome New Tab into a{" "}
          <span className="gradient-text">Personal Productivity OS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance"
        >
          Zenver OS replaces your boring new tab with a beautiful, customizable workspace inspired by Material You.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" className="text-base px-8 py-6 glow-primary font-semibold"
           onClick={handleDownload}  >
            <Download className="mr-2 h-5 w-5" />
            Download Zenver OS
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-base px-8 py-6 font-medium"
            onClick={() => document.getElementById("install")?.scrollIntoView({ behavior: "smooth" })}
          >
            See How It Works
          </Button>
        </motion.div>
      </div>
{/* Grid background */}
<div
  style={{
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    backgroundImage: `
      linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
    `,
    backgroundSize: "60px 60px",
    WebkitMaskImage:
      "radial-gradient(circle at center, black 40%, transparent 75%)",
    maskImage:
      "radial-gradient(circle at center, black 40%, transparent 75%)",
  }}
/>

      {/* Hero Mockup */}
      <motion.div
  initial={{ opacity: 0, y: 60, scale: 0.95 }}
  animate={{
    opacity: 1,
    y: [0, -18, 0],   // 👈 float movement
    scale: 1,
  }}
  transition={{
    opacity: { duration: 1, delay: 0.5 },
    y: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
  className="relative z-10 mt-16 md:mt-24 w-full max-w-5xl mx-auto"
>

        <div className="glass-panel p-2 md:p-3 glow-primary">
          <img
            src={heroMockup}
            alt="Zenver OS New Tab Dashboard showing clock, search bar, weather widget, todo list, and app shortcuts"
            className="w-full rounded-xl"
          />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 text-muted-foreground animate-float" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
