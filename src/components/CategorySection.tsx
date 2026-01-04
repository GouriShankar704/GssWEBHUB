import { Category } from "@/data/websites";
import WebsiteCard from "./WebsiteCard";
import { 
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

interface CategorySectionProps {
  category: Category;
  categoryIndex: number;
}

const CategorySection = ({ category, categoryIndex }: CategorySectionProps) => {
  const getIcon = (iconName: string): LucideIcon => {
    return iconMap[iconName] || Folder;
  };

  const IconComponent = getIcon(category.icon);

  // Alternate colors for section headers
  const headerColor = categoryIndex % 4 === 0 ? "text-primary" :
                     categoryIndex % 4 === 1 ? "text-secondary" :
                     categoryIndex % 4 === 2 ? "text-accent" :
                     "text-neon-green";

  const iconBg = categoryIndex % 4 === 0 ? "bg-primary/10" :
                categoryIndex % 4 === 1 ? "bg-secondary/10" :
                categoryIndex % 4 === 2 ? "bg-accent/10" :
                "bg-neon-green/10";

  return (
    <section className="mb-12">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 rounded-xl ${iconBg}`}>
          <IconComponent className={`w-6 h-6 ${headerColor}`} />
        </div>
        <div>
          <h2 className={`font-orbitron text-xl md:text-2xl font-bold ${headerColor}`}>
            {category.name}
          </h2>
          <p className="text-sm text-muted-foreground">
            {category.sites.length} resources
          </p>
        </div>
      </div>

      {/* Website Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {category.sites.map((site, siteIndex) => (
          <WebsiteCard
            key={site.url}
            name={site.name}
            url={site.url}
            description={site.description}
            category={category.name}
            index={categoryIndex * 10 + siteIndex}
          />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
