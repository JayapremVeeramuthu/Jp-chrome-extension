import { Download, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "./AnimatedSection";
const handleDownload = () => {
  const link = document.createElement("a");
  link.href = "/zenver-os-extension.zip"; // ✅ NO /public
  link.download = "zenver-os-extension.zip";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const FinalCTA = () => (
  <section className="section-padding">
    <div className="max-w-3xl mx-auto text-center">
      <AnimatedSection>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
          Your browser <span className="gradient-text">deserves better</span>.
        </h2>
        <p className="text-lg text-muted-foreground mb-10">
          Join thousands who made their Chrome New Tab beautiful and productive.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
            <BookOpen className="mr-2 h-5 w-5" />
            View Setup Guide
          </Button>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default FinalCTA;
