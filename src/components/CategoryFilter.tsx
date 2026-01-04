import { websiteData } from "@/data/websites";
import { 
  LayoutGrid, 
  Code2, 
  Brain, 
  Palette, 
  GraduationCap, 
  Rocket, 
  Shield, 
  Cloud, 
  Database, 
  GitBranch, 
  BookOpen, 
  Newspaper, 
  Briefcase, 
  Coins, 
  Film, 
  Wrench,
  Folder
} from "lucide-react";
import { LucideIcon } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Brain,
  Palette,
  GraduationCap,
  Rocket,
  Shield,
  Cloud,
  Database,
  GitBranch,
  BookOpen,
  Newspaper,
  Briefcase,
  Coins,
  Film,
  Wrench,
  Folder
};

const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  const getIcon = (iconName: string): LucideIcon => {
    return iconMap[iconName] || Folder;
  };

  return (
    <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
      {/* All button */}
      <button
        onClick={() => onCategoryChange(null)}
        type="button"
        className={`group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 ${
          selectedCategory === null
            ? "bg-primary text-primary-foreground border-primary neon-glow-cyan"
            : "bg-card/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
        }`}
      >
        <LayoutGrid className="w-4 h-4" />
        <span className="text-sm font-medium">All</span>
      </button>

      {websiteData.map((category, index) => {
        const IconComponent = getIcon(category.icon);
        const isSelected = selectedCategory === category.name;
        
        // Alternate neon colors
        const glowClass = index % 4 === 0 ? "neon-glow-cyan" : 
                         index % 4 === 1 ? "neon-glow-purple" : 
                         index % 4 === 2 ? "neon-glow-pink" : "neon-glow-green";
        
        const activeColors = index % 4 === 0 ? "bg-primary text-primary-foreground border-primary" : 
                            index % 4 === 1 ? "bg-secondary text-secondary-foreground border-secondary" : 
                            index % 4 === 2 ? "bg-accent text-accent-foreground border-accent" : 
                            "bg-neon-green text-primary-foreground border-neon-green";

        return (
          <button
            key={category.name}
            onClick={() => onCategoryChange(category.name)}
            className={`group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 ${
              isSelected
                ? `${activeColors} ${glowClass}`
                : "bg-card/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
            }`}
          >
            <IconComponent className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">{category.name}</span>
            <span className="text-sm font-medium sm:hidden">
              {category.name.split(" ")[0]}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
