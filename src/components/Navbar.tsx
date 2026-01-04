import { useState, useEffect } from "react";
import { Zap, Menu, X } from "lucide-react";
import { getTotalCount } from "@/data/websites";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalSites = getTotalCount();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Zap className="w-8 h-8 text-primary transition-all duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="font-orbitron text-xl md:text-2xl font-bold tracking-wider">
              <span className="text-primary">Gss</span>
              <span className="text-foreground">WEBHUB</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#categories"
              className="relative text-muted-foreground hover:text-foreground transition-colors duration-300 group"
            >
              <span>Categories</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#all-sites"
              className="relative text-muted-foreground hover:text-foreground transition-colors duration-300 group"
            >
              <span>All Sites</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
            </a>
            <div className="flex items-center gap-2 px-4 py-2 glass-card">
              <span className="text-sm text-muted-foreground">Total Sites:</span>
              <span className="font-orbitron text-primary font-bold">{totalSites}+</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-slide-up">
            <div className="flex flex-col gap-4">
              <a
                href="#categories"
                onClick={() => setMobileMenuOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors px-2 py-2"
              >
                Categories
              </a>
              <a
                href="#all-sites"
                onClick={() => setMobileMenuOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors px-2 py-2"
              >
                All Sites
              </a>
              <div className="flex items-center gap-2 px-2 py-2">
                <span className="text-sm text-muted-foreground">Total Sites:</span>
                <span className="font-orbitron text-primary font-bold">{totalSites}+</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
