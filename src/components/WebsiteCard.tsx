import { ExternalLink, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface WebsiteCardProps {
  name: string;
  url: string;
  description?: string;
  category: string;
  index: number;
}

const WebsiteCard = ({ name, url, description, category, index }: WebsiteCardProps) => {
  const [copied, setCopied] = useState(false);

  // Get domain for favicon
  const getDomain = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return domain;
    } catch {
      return url;
    }
  };

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  // Alternate glow colors based on index
  const glowVariant = index % 4;
  const hoverGlow = glowVariant === 0 ? "group-hover:shadow-[0_0_30px_hsl(185,100%,50%,0.3)]" :
                   glowVariant === 1 ? "group-hover:shadow-[0_0_30px_hsl(280,100%,60%,0.3)]" :
                   glowVariant === 2 ? "group-hover:shadow-[0_0_30px_hsl(330,100%,60%,0.3)]" :
                   "group-hover:shadow-[0_0_30px_hsl(150,100%,50%,0.3)]";

  const borderHover = glowVariant === 0 ? "group-hover:border-primary/50" :
                     glowVariant === 1 ? "group-hover:border-secondary/50" :
                     glowVariant === 2 ? "group-hover:border-accent/50" :
                     "group-hover:border-neon-green/50";

  return (
    <div
      className={`group relative glass-card p-5 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 ${hoverGlow} ${borderHover} cursor-pointer animate-scale-in`}
      style={{ animationDelay: `${(index % 12) * 50}ms` }}
    >
      {/* Animated gradient border on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-[-1px] rounded-xl bg-gradient-to-r from-primary via-secondary to-accent opacity-30 blur-sm" />
      </div>

      <div className="relative z-10">
        {/* Header with favicon and actions */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            {/* Favicon */}
            <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center overflow-hidden">
              <img
                src={`https://www.google.com/s2/favicons?domain=${getDomain(url)}&sz=32`}
                alt={name}
                className="w-6 h-6"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <h3 className="font-orbitron text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                {name}
              </h3>
              <span className="text-xs text-muted-foreground">{getDomain(url)}</span>
            </div>
          </div>

          {/* Copy button */}
          <button
            onClick={handleCopyLink}
            className="p-2 rounded-lg bg-muted/50 text-muted-foreground hover:text-primary hover:bg-muted transition-all duration-200"
            title="Copy link"
          >
            {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Description */}
        {description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {description}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          {/* Category tag */}
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground">
            {category}
          </span>

          {/* Visit button */}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-sm font-medium"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Visit</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default WebsiteCard;
