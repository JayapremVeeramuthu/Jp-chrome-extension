import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";


const handleDownload = () => {
  const link = document.createElement("a");
  link.href = "/zenver-os-extension.zip"; // ✅ NO /public
  link.download = "zenver-os-extension.zip";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const Navbar = () => (

  
  <motion.nav
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="fixed top-0 left-0 right-0 z-50 glass-panel-strong border-0 border-b border-border rounded-none"
  >
    <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-8 h-16">
      <span className="text-lg font-bold text-foreground tracking-tight">Zenver OS</span>
      <div className="flex items-center gap-4">
        <a href="#install" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
          Install Guide
        </a>
        <Button size="sm" className="font-medium" 
         onClick={handleDownload}  >
          <Download className="mr-1.5 h-4 w-4" />
          Download
        </Button>
      </div>
    </div>
  </motion.nav>
);

export default Navbar;
