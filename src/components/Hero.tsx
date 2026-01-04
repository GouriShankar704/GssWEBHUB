import { Search, Sparkles, ArrowDown } from "lucide-react";
import { getTotalCount, websiteData } from "@/data/websites";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Hero = ({ searchQuery, onSearchChange }: HeroProps) => {
  const totalSites = getTotalCount();
  const totalCategories = websiteData.length;

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow delay-500" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow delay-300" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-8 animate-slide-up">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Your Gateway to {totalSites}+ Powerful Resources
            </span>
          </div>

          {/* Title */}
          <h1 className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <span className="text-foreground">Discover The</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Digital Universe
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "200ms" }}>
            A curated collection of the best tools, resources, and platforms across{" "}
            <span className="text-primary font-semibold">{totalCategories} categories</span>.
            Find what you need, instantly.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "300ms" }}>
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl opacity-50 blur-lg group-hover:opacity-75 transition-opacity duration-300" />
              
              <div className="relative flex items-center bg-card/90 backdrop-blur-xl rounded-xl border border-border/50 overflow-hidden">
                <Search className="w-5 h-5 text-muted-foreground ml-4" />
                <input
                  type="text"
                  placeholder="Search 150+ websites..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full px-4 py-4 md:py-5 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none font-inter text-base md:text-lg"
                />
                <div className="hidden sm:flex items-center gap-1 mr-4 px-3 py-1.5 bg-muted rounded-lg text-xs text-muted-foreground">
                  <span>⌘</span>
                  <span>K</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 animate-slide-up" style={{ animationDelay: "400ms" }}>
            <div className="text-center">
              <div className="font-orbitron text-3xl md:text-4xl font-bold text-primary">
                {totalSites}+
              </div>
              <div className="text-sm text-muted-foreground mt-1">Websites</div>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-3xl md:text-4xl font-bold text-secondary">
                {totalCategories}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Categories</div>
            </div>
            <div className="text-center">
              <div className="font-orbitron text-3xl md:text-4xl font-bold text-accent">
                100%
              </div>
              <div className="text-sm text-muted-foreground mt-1">Free Access</div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
            <a href="#categories" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <span className="text-xs">Explore</span>
              <ArrowDown className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
