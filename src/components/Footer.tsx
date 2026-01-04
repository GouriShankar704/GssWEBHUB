import { Zap, Github, Twitter, Linkedin, Heart, MapPin } from "lucide-react";
import { getTotalCount, websiteData } from "@/data/websites";

const Footer = () => {
  const totalSites = getTotalCount();
  const totalCategories = websiteData.length;

  return (
    <footer className="relative border-t border-border/50 bg-card/30 backdrop-blur-xl mt-20">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-primary" />
              <span className="font-orbitron text-xl font-bold">
                <span className="text-primary">Gss</span>
                <span className="text-foreground">WEBHUB</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Your gateway to the best resources on the web. Curated with care for developers, designers, and creators.
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="font-orbitron text-2xl font-bold text-primary">
                {totalSites}+
              </div>
              <div className="text-sm text-muted-foreground">Websites</div>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-2xl font-bold text-secondary">
                {totalCategories}
              </div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center lg:items-start gap-3">
            <h4 className="font-orbitron text-sm font-semibold text-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" />
              Location
            </h4>
            <p className="text-sm text-muted-foreground text-center lg:text-left">
              India
            </p>
            <p className="text-xs text-muted-foreground/70">
              Building for the global community
            </p>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-orbitron text-sm font-semibold text-foreground text-center lg:text-left">
              Connect With Us
            </h4>
            <div className="flex justify-center lg:justify-start items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-xl bg-muted/50 text-muted-foreground hover:text-foreground transition-all duration-300 hover:neon-glow-cyan"
                title="GitHub"
              >
                <div className="absolute inset-0 rounded-xl bg-primary/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
                <Github className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-xl bg-muted/50 text-muted-foreground hover:text-foreground transition-all duration-300 hover:neon-glow-purple"
                title="LinkedIn"
              >
                <div className="absolute inset-0 rounded-xl bg-secondary/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
                <Linkedin className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-xl bg-muted/50 text-muted-foreground hover:text-foreground transition-all duration-300 hover:neon-glow-pink"
                title="Twitter / X"
              >
                <div className="absolute inset-0 rounded-xl bg-accent/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
                <Twitter className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 GssWEBHUB. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-accent animate-pulse" /> for the community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
