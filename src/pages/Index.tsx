import { useState, useMemo, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import CategorySection from "@/components/CategorySection";
import WebsiteCard from "@/components/WebsiteCard";
import Footer from "@/components/Footer";
import { websiteData, getAllWebsites, getTotalCount } from "@/data/websites";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get all websites with their categories
  const allWebsites = useMemo(() => getAllWebsites(), []);

  // Filter websites based on search query and category
  const filteredResults = useMemo(() => {
    let results = allWebsites;

    if (selectedCategory) {
      results = results.filter((site) => site.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        (site) =>
          site.name.toLowerCase().includes(query) ||
          site.category.toLowerCase().includes(query) ||
          (site.description && site.description.toLowerCase().includes(query))
      );
    }

    return results;
  }, [allWebsites, searchQuery, selectedCategory]);

  // Filter categories for display
  const filteredCategories = useMemo(() => {
    if (selectedCategory) {
      return websiteData.filter((cat) => cat.name === selectedCategory);
    }
    return websiteData;
  }, [selectedCategory]);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        searchInput?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-background">
        <Navbar />

        {/* Hero Section */}
        <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Categories Section */}
        <section id="categories" className="container mx-auto px-4 py-16">
          {/* Category Filter */}
          <div className="mb-12">
            <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-center mb-8">
              <span className="text-foreground">Browse by</span>{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Category
              </span>
            </h2>
            <CategoryFilter
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>

          {/* Search Results or Category Grid */}
          <div id="all-sites">
            {isSearching ? (
              // Search Results
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-orbitron text-xl font-semibold text-foreground">
                    Search Results
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    {filteredResults.length} result{filteredResults.length !== 1 ? "s" : ""} found
                  </span>
                </div>

                {filteredResults.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredResults.map((site, index) => (
                      <WebsiteCard
                        key={`${site.category}-${site.url}`}
                        name={site.name}
                        url={site.url}
                        description={site.description}
                        category={site.category}
                        index={index}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground text-lg mb-4">
                      No websites found for "{searchQuery}"
                    </p>
                    <button
                      onClick={() => setSearchQuery("")}
                      className="px-6 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      Clear search
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Category Sections
              <div className="space-y-16">
                {filteredCategories.map((category, index) => (
                  <CategorySection
                    key={category.name}
                    category={category}
                    categoryIndex={index}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
  );
};

export default Index;
